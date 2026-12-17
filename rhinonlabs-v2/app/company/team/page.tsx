import Link from "next/link";
import { KeywordPage, keywordMetadata } from "@/components/KeywordPage";
import { COMPANY } from "@/lib/site";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";

export const metadata = keywordMetadata("/company/team");

export default function TeamPage() {
  return (
    <KeywordPage path="/company/team" links={[
      { href: "/about", label: "About Rhinon Labs" },
      { href: "/hire-developers", label: "Hire developers" },
      { href: "/company/careers", label: "Careers" },
    ]}>
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8">
        <ScrollRevealText as="h2" text="Leadership" className="font-display text-2xl font-bold" />
        <article className="mt-5 max-w-md rounded-2xl border border-[#DDE4FF] brand-card-glow p-6 shadow-sm hover:border-[#1C2BFF]/50 hover:shadow-lg transition-all">
          <h3 className="font-display text-lg font-bold text-[#0B0F19]">{COMPANY.founder.name}</h3>
          <p className="mt-1 text-sm font-medium text-[#1F2937]">{COMPANY.founder.jobTitle}</p>
          <Link href={COMPANY.founder.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C2BFF] hover:underline">LinkedIn profile</Link>
        </article>
      </section>
    </KeywordPage>
  );
}
