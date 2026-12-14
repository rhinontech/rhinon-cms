import type { ReactNode } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import pages from "@/data/keywordPages.json";

type PagePath = keyof typeof pages;

export function keywordMetadata(path: PagePath): Metadata {
  const { title } = pages[path];
  return { title: `${title} | Rhinon Labs`, alternates: { canonical: path } };
}

export function KeywordGuide({ path }: { path: PagePath }) {
  const page = pages[path];
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{page.sections[0]}</h2>
      <p className="mt-4 max-w-3xl leading-7 text-[#4A5670]">{page.intro}</p>
      <h2 className="mt-10 font-display text-2xl font-bold tracking-tight sm:text-3xl">{page.sections[1]}</h2>
      <p className="mt-4 max-w-3xl leading-7 text-[#4A5670]">{page.details}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {page.cards.map((card) => (
          <article key={card.title} className="rounded-2xl border border-[#E3E8F2] bg-[#F7F9FF] p-6">
            <h3 className="font-display text-lg font-bold">{card.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#4A5670]">{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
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
          <h1 className="max-w-4xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl">{pages[path].heading}</h1>
          {links?.length ? (
            <ul className="mt-8 flex flex-wrap gap-3">
              {links.map(({ href, label }) => (
                <li key={href}><Link href={href} className="inline-flex rounded-full border border-[#C8D2FF] bg-white px-4 py-2 font-semibold text-[#1C2BFF] hover:bg-[#EDF1FF]">{label}</Link></li>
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
