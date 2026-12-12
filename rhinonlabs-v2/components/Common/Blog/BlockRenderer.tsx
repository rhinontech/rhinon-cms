import type { BlogBlock } from "@/lib/api";
import { extractYouTubeId, optimizeArticleImages, stripScripts, withHeadingIds } from "./blocks";

function Caption({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <figcaption className="mt-3 text-center text-xs font-medium tracking-wide text-[#6B7891]">
      {text}
    </figcaption>
  );
}

export function BlockRenderer({ blocks }: { blocks: BlogBlock[] }) {
  const seenHeadings = new Map<string, number>();

  return (
    <div className="space-y-9">
      {blocks.map((block) => {
        switch (block.type) {
          case "paragraph":
            return (
              <div
                key={block.id}
                className="article-html text-[#4A5670] text-base sm:text-[17px] leading-[1.8] [&_h2]:font-display [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:font-extrabold [&_h2]:tracking-[-0.03em] [&_h2]:text-[#0B0F19] [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:scroll-mt-28 [&_h3]:font-display [&_h3]:text-xl [&_h3]:sm:text-2xl [&_h3]:font-bold [&_h3]:tracking-[-0.02em] [&_h3]:text-[#0B0F19] [&_h3]:mt-9 [&_h3]:mb-3 [&_p]:mb-5 [&_strong]:text-[#0B0F19] [&_strong]:font-semibold [&_a]:text-[#1C2BFF] [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-[#1522D9] [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:my-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_ol]:my-5 [&_blockquote]:rounded-2xl [&_blockquote]:bg-[#F2F5FC] [&_blockquote]:border [&_blockquote]:border-gray-200/80 [&_blockquote]:px-6 [&_blockquote]:py-5 [&_blockquote]:my-6 [&_blockquote]:text-[#0B0F19] [&_code]:rounded-md [&_code]:bg-[#F2F5FC] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm [&_code]:text-[#0B0F19] [&_pre]:rounded-2xl [&_pre]:bg-[#F2F5FC] [&_pre]:border [&_pre]:border-gray-200/80 [&_pre]:p-5 [&_pre]:overflow-x-auto [&_pre]:my-6 [&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_th]:bg-[#F2F5FC] [&_th]:text-[#0B0F19] [&_th]:font-semibold [&_th]:text-left [&_th]:p-3 [&_th]:border [&_th]:border-gray-200 [&_td]:p-3 [&_td]:border [&_td]:border-gray-200 [&_img]:rounded-2xl [&_img]:border [&_img]:border-gray-200/80 [&_img]:my-6"
                dangerouslySetInnerHTML={{
                  __html: optimizeArticleImages(
                    withHeadingIds(stripScripts(block.html), seenHeadings)
                  ),
                }}
              />
            );
          case "image":
            if (!block.url) return null;
            return (
              <figure key={block.id}>
                <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-[#F2F5FC]">
                  <img
                    src={block.url}
                    alt={block.alt || ""}
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <Caption text={block.credit} />
              </figure>
            );
          case "video":
            if (!block.url) return null;
            return (
              <figure key={block.id}>
                <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-[#0B0F19]">
                  <video
                    src={block.url}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full"
                  />
                </div>
                <Caption text={block.caption} />
              </figure>
            );
          case "youtube": {
            const videoId = extractYouTubeId(block.url);
            if (!videoId) return null;
            return (
              <figure key={block.id}>
                <div className="aspect-video overflow-hidden rounded-3xl border border-gray-200/80 bg-[#0B0F19]">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                    title="YouTube video"
                    className="h-full w-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <Caption text={block.caption} />
              </figure>
            );
          }
          default:
            return null;
        }
      })}
    </div>
  );
}
