import { Router, Response } from "express";
import fs from "fs";
import os from "os";
import multer from "multer";
import { authorize, AuthRequest } from "../middleware/authenticate";
import { keepTenantContext } from "../services/tenantContext";
import {
  MAX_IMAGE_MB,
  MAX_VIDEO_MB,
  mediaKind,
  FolderError,
  LIBRARY_SCREENS,
  createPageFolder,
  createSectionFolder,
  deleteCreatedFolder,
  deletePageImage,
  listPageFolders,
  listPageImages,
  screenGroups,
  uploadPageImages,
  type LibraryScreen,
} from "../services/labsPageImages";

/**
 * /content/page-images — image library for the Rhinon Labs website pages.
 * Mounted inside content.ts after `authenticate` + `requirePlatformOrg`, so only the
 * platform workspace reaches it; each route adds its own permission check.
 */
const router = Router();

const MAX_FILES = 20;
const MB = 1024 * 1024;
// Files go to temp disk, not memory: a 1 GB video must not sit in RAM on a 4 GB server.
// Multer enforces the larger (video) cap; the per-type image cap is checked after upload.
const upload = multer({ dest: os.tmpdir(), limits: { fileSize: MAX_VIDEO_MB * MB, files: MAX_FILES } });
const removeTemp = (files: Express.Multer.File[]) => files.forEach((f) => fs.promises.unlink(f.path).catch(() => {}));

const SEGMENT = /^[a-z0-9][a-z0-9-]{0,99}$/;
/** JSON section keys are camelCase ("finalCta"); created folders are kebab-case ("team-photos"). */
const SECTION = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,59}$/;
const MAX_NAME = 80;

const asScreen = (v: unknown): LibraryScreen | undefined =>
  typeof v === "string" && LIBRARY_SCREENS.includes(v as LibraryScreen) ? (v as LibraryScreen) : undefined;

function fail(res: Response, err: unknown, what: string): void {
  if (err instanceof FolderError) {
    res.status(err.status).json({ message: err.message });
    return;
  }
  console.error(`[page-images] ${what} failed:`, err);
  res.status(500).json({ message: `${what[0].toUpperCase()}${what.slice(1)} failed` });
}

// GET /content/page-images?screen=services — a screen's pages (section folders, image counts)
// and its groups (the JSON menuGroup names) in the order the site lists them
router.get("/", authorize("content:read"), async (req: AuthRequest, res: Response) => {
  const screen = asScreen(req.query.screen);
  if (!screen) {
    res.status(400).json({ message: `screen must be one of: ${LIBRARY_SCREENS.join(", ")}` });
    return;
  }
  try {
    const pages = await listPageFolders(screen);
    res.json({ pages, groups: screenGroups(screen, pages) });
  } catch (err) {
    fail(res, err, "loading pages");
  }
});

// POST /content/page-images/folders/page { screen, group, name } — new page folder in a screen's group
router.post("/folders/page", authorize("content:write"), async (req: AuthRequest, res: Response) => {
  const screen = asScreen(req.body?.screen);
  const group = typeof req.body?.group === "string" ? req.body.group : "";
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (!screen || !group || !name || name.length > MAX_NAME) {
    res.status(400).json({ message: `screen, group and a name of up to ${MAX_NAME} characters are required` });
    return;
  }
  try {
    res.status(201).json({ page: await createPageFolder(screen, group, name) });
  } catch (err) {
    fail(res, err, "creating the page");
  }
});

// POST /content/page-images/folders/section { category, slug, name } — new section folder in a page
router.post("/folders/section", authorize("content:write"), async (req: AuthRequest, res: Response) => {
  const category = typeof req.body?.category === "string" ? req.body.category : "";
  const slug = typeof req.body?.slug === "string" ? req.body.slug : "";
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (!SEGMENT.test(category) || !SEGMENT.test(slug) || !name || name.length > MAX_NAME) {
    res.status(400).json({ message: `category, slug and a name of up to ${MAX_NAME} characters are required` });
    return;
  }
  try {
    res.status(201).json({ section: await createSectionFolder(category, slug, name) });
  } catch (err) {
    fail(res, err, "creating the folder");
  }
});

// DELETE /content/page-images/folders?category=&slug=[&section=] — remove an empty folder created here
router.delete("/folders", authorize("content:write"), async (req: AuthRequest, res: Response) => {
  const { category, slug, section } = req.query;
  if (typeof category !== "string" || typeof slug !== "string" || !SEGMENT.test(category) || !SEGMENT.test(slug)
    || (section !== undefined && (typeof section !== "string" || !SECTION.test(section)))) {
    res.status(400).json({ message: "Invalid folder" });
    return;
  }
  try {
    await deleteCreatedFolder(category, slug, section as string | undefined);
    res.json({ ok: true });
  } catch (err) {
    fail(res, err, "deleting the folder");
  }
});

// GET /content/page-images/:category/:slug — the page's images, grouped by section
router.get("/:category/:slug", authorize("content:read"), async (req: AuthRequest, res: Response) => {
  const { category, slug } = req.params;
  if (!SEGMENT.test(category) || !SEGMENT.test(slug)) {
    res.status(400).json({ message: "Invalid page" });
    return;
  }
  try {
    const sections = await listPageImages(category, slug);
    if (!sections) {
      res.status(404).json({ message: "Page not found" });
      return;
    }
    res.json({ sections });
  } catch (err) {
    fail(res, err, "loading images");
  }
});

// POST /content/page-images/:category/:slug/:section — upload images (field "images", up to 20)
router.post(
  "/:category/:slug/:section",
  authorize("content:write"),
  keepTenantContext((req, res, next) =>
    upload.array("images", MAX_FILES)(req, res, (err?: unknown) => {
      if (err instanceof multer.MulterError) {
        const message = err.code === "LIMIT_FILE_SIZE" ? `Videos must be under ${MAX_VIDEO_MB / 1024} GB` : err.code === "LIMIT_FILE_COUNT" ? `Upload at most ${MAX_FILES} files at a time` : err.message;
        (res as Response).status(400).json({ message });
        return;
      }
      next(err);
    })
  ),
  async (req: AuthRequest, res: Response) => {
    const { category, slug, section } = req.params;
    const files = (req.files as Express.Multer.File[] | undefined) ?? [];
    try {
      if (!SEGMENT.test(category) || !SEGMENT.test(slug) || !SECTION.test(section)) {
        res.status(400).json({ message: "Invalid folder" });
        return;
      }
      if (!files.length) {
        res.status(400).json({ message: "No files provided" });
        return;
      }
      const notMedia = files.find((f) => !mediaKind(f.mimetype));
      if (notMedia) {
        res.status(400).json({ message: `${notMedia.originalname}: only images or videos can be uploaded` });
        return;
      }
      const tooBig = files.find((f) => mediaKind(f.mimetype) === "image" && f.size > MAX_IMAGE_MB * MB);
      if (tooBig) {
        res.status(413).json({ message: `${tooBig.originalname}: images must be under ${MAX_IMAGE_MB} MB` });
        return;
      }
      res.status(201).json({ images: await uploadPageImages(category, slug, section, files) });
    } catch (err) {
      fail(res, err, "upload");
    } finally {
      removeTemp(files);
    }
  }
);

// DELETE /content/page-images?key=... — remove one image from the library
router.delete("/", authorize("content:write"), async (req: AuthRequest, res: Response) => {
  const key = typeof req.query.key === "string" ? req.query.key : "";
  try {
    if (!(await deletePageImage(key))) {
      res.status(400).json({ message: "Not an image in the page library" });
      return;
    }
    res.json({ ok: true });
  } catch (err) {
    fail(res, err, "deleting the image");
  }
});

export default router;
