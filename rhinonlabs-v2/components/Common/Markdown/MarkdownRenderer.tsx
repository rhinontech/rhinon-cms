import React from "react";
import { slugifyHeading } from "@/components/Common/Blog/blocks";

export function MarkdownRenderer({ content }: { content: string }) {
  if (!content) return null;

  const renderInline = (text: string, keyBase: string | number): React.ReactNode[] => {
    const out: React.ReactNode[] = [];
    text.split(/<br\s*\/?>/i).forEach((segment, bi) => {
      if (bi > 0) out.push(<br key={`${keyBase}-br-${bi}`} />);
      segment.split(/(\*\*.*?\*\*)/g).forEach((part, j) => {
        if (!part) return;
        if (part.startsWith("**") && part.endsWith("**")) {
          out.push(
            <strong key={`${keyBase}-b-${bi}-${j}`} className="font-semibold text-[#0B0F19]">
              {part.slice(2, -2)}
            </strong>
          );
        } else {
          out.push(<React.Fragment key={`${keyBase}-t-${bi}-${j}`}>{part}</React.Fragment>);
        }
      });
    });
    return out;
  };

  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];

  let list: React.ReactNode[] = [];
  const flushList = () => {
    if (list.length) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="space-y-3 my-6 pl-1 list-none">
          {list}
        </ul>
      );
      list = [];
    }
  };

  let inCode = false;
  let codeLines: string[] = [];
  const flushCode = () => {
    elements.push(
      <pre
        key={`pre-${elements.length}`}
        className="my-7 p-5 rounded-2xl bg-[#F2F5FC] border border-gray-200/80 overflow-x-auto text-sm leading-relaxed text-[#0B0F19] font-label"
      >
        <code>{codeLines.join("\n")}</code>
      </pre>
    );
    codeLines = [];
  };

  lines.forEach((line, i) => {
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      if (inCode) {
        flushCode();
        inCode = false;
      } else {
        flushList();
        inCode = true;
      }
      return;
    }
    if (inCode) {
      codeLines.push(line);
      return;
    }

    const bullet = trimmed.match(/^[-*]\s+(.*)/);
    const ordered = trimmed.match(/^\d+\.\s+(.*)/);
    if (bullet || ordered) {
      const itemText = bullet ? bullet[1] : ordered![1];
      list.push(
        <li key={i} className="flex gap-3 text-[#4A5670] text-base sm:text-[17px] leading-[1.75]">
          <span className="text-[#1C2BFF] font-bold shrink-0 mt-0.5">•</span>
          <span>{renderInline(itemText, i)}</span>
        </li>
      );
      return;
    }

    flushList();

    if (trimmed === "") {
      elements.push(<div key={i} className="h-3" />);
      return;
    }

    if (trimmed.startsWith(">")) {
      elements.push(
        <blockquote
          key={i}
          className="my-7 rounded-2xl bg-[#F2F5FC] border border-gray-200/80 px-6 py-5 italic text-[#0B0F19] text-base sm:text-lg leading-relaxed"
        >
          {renderInline(trimmed.replace(/^>\s?/, ""), i)}
        </blockquote>
      );
      return;
    }

    if (trimmed.startsWith("### ")) {
      elements.push(
        <h3
          key={i}
          className="font-display text-xl sm:text-2xl font-extrabold text-[#0B0F19] mt-10 mb-4 tracking-[-0.02em]"
        >
          {renderInline(trimmed.slice(4), i)}
        </h3>
      );
    } else if (trimmed.startsWith("## ")) {
      elements.push(
        <h2
          key={i}
          id={slugifyHeading(trimmed.slice(3))}
          className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B0F19] mt-14 mb-5 border-b border-gray-200/80 pb-3 tracking-[-0.03em] scroll-mt-28"
        >
          {renderInline(trimmed.slice(3), i)}
        </h2>
      );
    } else if (trimmed.startsWith("# ")) {
      elements.push(
        <h1
          key={i}
          className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B0F19] mt-14 mb-6 tracking-[-0.035em] leading-[1.1]"
        >
          {renderInline(trimmed.slice(2), i)}
        </h1>
      );
    } else {
      elements.push(
        <p key={i} className="mb-5 text-base sm:text-[17px] text-[#4A5670] leading-[1.8]">
          {renderInline(line, i)}
        </p>
      );
    }
  });

  flushList();
  if (inCode) flushCode();

  return <div className="article-content">{elements}</div>;
}

export default MarkdownRenderer;
