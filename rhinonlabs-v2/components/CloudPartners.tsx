/**
 * Cloud partner logos. They keep their official colours: the partner programmes'
 * brand rules forbid recolouring them, so no grayscale treatment here.
 */
const PARTNERS = [
  {
    name: 'Microsoft Azure',
    src: '/images/photos/ms.svg',
    alt: 'Microsoft Azure cloud partner logo',
    width: 130,
    height: 41,
  },
  {
    name: 'AWS Partner Network',
    src: '/images/photos/aws.svg',
    alt: 'AWS Partner Network logo',
    width: 131,
    height: 41,
  },
  {
    name: 'Google Cloud',
    src: '/images/photos/googlecloud.svg',
    alt: 'Google Cloud partner logo',
    width: 98,
    height: 41,
  },
] as const;

export function CloudPartners({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      <span className="font-label text-xs uppercase tracking-[0.14em] text-[#6B7891]">
        Cloud partners
      </span>
      <ul className="flex flex-wrap items-center gap-x-7 gap-y-4 sm:gap-x-8">
        {PARTNERS.map((partner) => (
          <li key={partner.name}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static SVG lockups, nothing for next/image to optimise */}
            <img
              src={partner.src}
              alt={partner.alt}
              width={partner.width}
              height={partner.height}
              decoding="async"
              className="h-8 w-auto sm:h-9"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
