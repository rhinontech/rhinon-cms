/**
 * One-time script to compress existing images in S3 under the `content/` prefix.
 * Preserves existing S3 keys so all existing blog/CMS URLs remain valid.
 *
 * Usage:
 *   node scripts/optimize-existing-images.mjs           # dry-run (default)
 *   node scripts/optimize-existing-images.mjs --apply   # actually overwrite in S3
 */
import "dotenv/config";
import { S3Client, ListObjectsV2Command, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import sharp from "sharp";

const BUCKET = process.env.S3_BUCKET || "rhinontech-assets";
const REGION = process.env.AWS_REGION || "ap-south-1";
const PREFIX = "content/";
const APPLY = process.argv.includes("--apply");

const s3 = new S3Client({ region: REGION });

async function compressBuffer(buffer, key) {
  const lower = key.toLowerCase();
  const pipeline = sharp(buffer).rotate().resize({ width: 1600, withoutEnlargement: true });

  if (lower.endsWith(".png")) {
    return { body: await pipeline.png({ compressionLevel: 9, palette: true }).toBuffer(), contentType: "image/png" };
  }
  if (lower.endsWith(".webp")) {
    return { body: await pipeline.webp({ quality: 82 }).toBuffer(), contentType: "image/webp" };
  }
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) {
    return { body: await pipeline.jpeg({ quality: 80, mozjpeg: true }).toBuffer(), contentType: "image/jpeg" };
  }
  return null;
}

async function main() {
  let continuationToken;
  let scanned = 0;
  let optimized = 0;
  let savedBytes = 0;

  console.log(`Scanning s3://${BUCKET}/${PREFIX} (${APPLY ? "APPLY" : "DRY-RUN"})...`);

  do {
    const listRes = await s3.send(
      new ListObjectsV2Command({
        Bucket: BUCKET,
        Prefix: PREFIX,
        ContinuationToken: continuationToken,
      })
    );

    for (const obj of listRes.Contents || []) {
      const key = obj.Key;
      if (!key || !/\.(jpe?g|png|webp)$/i.test(key)) continue;
      scanned++;

      const getRes = await s3.send(new GetObjectCommand({ Bucket: BUCKET, Key: key }));
      const original = Buffer.from(await getRes.Body.transformToByteArray());
      const result = await compressBuffer(original, key);
      if (!result || result.body.length >= original.length) continue;

      const saved = original.length - result.body.length;
      savedBytes += saved;
      optimized++;

      console.log(
        `${APPLY ? "OPTIMIZED" : "WOULD OPTIMIZE"} ${key}: ${(original.length / 1024).toFixed(1)}KB -> ${(result.body.length / 1024).toFixed(1)}KB (-${((saved / original.length) * 100).toFixed(0)}%)`
      );

      if (APPLY) {
        await s3.send(
          new PutObjectCommand({
            Bucket: BUCKET,
            Key: key,
            Body: result.body,
            ContentType: result.contentType,
          })
        );
      }
    }

    continuationToken = listRes.IsTruncated ? listRes.NextContinuationToken : undefined;
  } while (continuationToken);

  console.log(`\nDone. Scanned: ${scanned}, Optimized: ${optimized}, Total saved: ${(savedBytes / (1024 * 1024)).toFixed(2)} MB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
