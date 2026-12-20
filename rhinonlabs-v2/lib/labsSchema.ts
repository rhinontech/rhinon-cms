import { COMPANY, SCHEMA_IDS, SITE_URL } from "@/lib/site";

/**
 * JSON-LD for a keyword page (service / solution / industry), built only from what the page
 * visibly shows: its name and description, the breadcrumb trail and its FAQs. No ratings,
 * reviews, prices or counts — those would be claims the page does not make.
 */
export function labsPageJsonLd({
  path,
  name,
  description,
  crumb,
  faqs,
}: {
  path: string;
  name: string;
  description: string;
  crumb: { label: string; href: string };
  faqs?: { q: string; a: string }[];
}) {
  const url = `${SITE_URL}${path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      serviceType: name,
      description,
      url,
      areaServed: COMPANY.areaServed,
      provider: { "@type": "Organization", "@id": SCHEMA_IDS.organization, name: COMPANY.name, url: SITE_URL },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: crumb.label, item: `${SITE_URL}${crumb.href}` },
        { "@type": "ListItem", position: 3, name, item: url },
      ],
    },
  ];
  if (faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
