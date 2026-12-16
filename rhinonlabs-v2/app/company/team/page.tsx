import Link from "next/link";
import { KeywordPage, keywordMetadata } from "@/components/KeywordPage";
import { COMPANY } from "@/lib/site";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";

export const metadata = keywordMetadata("/company/team");

export default function TeamPage() {
  return (
    <KeywordPage path="/company/team" links={[
      { href: "/about-us", label: "About Rhinon Labs" },
      { href: "/hire-developers", label: "Hire developers" },
      { href: "/company/careers", label: "Careers" },
    ]}>
      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
        <ScrollRevealText as="h2" text="Leadership" className="font-display text-2xl font-bold" />
        <article className="mt-4 max-w-md rounded-2xl border border-[#E3E8F2] p-6">
          <h3 className="font-display text-lg font-bold">{COMPANY.founder.name}</h3>
          <p className="mt-1 text-[#4A5670]">{COMPANY.founder.jobTitle}</p>
          <Link href={COMPANY.founder.linkedin} className="mt-3 inline-block font-semibold text-[#1C2BFF]">LinkedIn profile</Link>
        </article>
      </section>
    </KeywordPage>
  );
}
