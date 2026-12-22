import type { ReactNode } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import pages from "@/data/keywordPages.json";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";

type PagePath = keyof typeof pages;

export function keywordMetadata(path: PagePath): Metadata {
  const { title } = pages[path];
  return { title: `${title} | Rhinon Labs`, alternates: { canonical: path } };
}

export function KeywordGuide({ path: _path }: { path: PagePath }) {
  return null;
}

export function KeywordPage({ path, children, links }: {
  path: PagePath;
  children?: ReactNode;
  links?: { href: string; label: string }[];
}) {
  return (
    <main>
      <section className="bg-[#F5F7FC] px-5 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-24">
        <div className="mx-auto max-w-7xl">
          <ScrollRevealText as="h1" text={pages[path].heading} className="max-w-4xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl" />
          {links?.length ? (
            <ul className="mt-8 flex flex-wrap gap-3">
              {links.map(({ href, label }) => (
                <li key={href}><Link href={href} className="inline-flex rounded-full border border-[#C8D2FF] bg-white px-4 py-2 font-semibold text-[#002C70] hover:bg-[#EDF1FF]">{label}</Link></li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>
      {children}
      <KeywordGuide path={path} />
    </main>
  );
}
