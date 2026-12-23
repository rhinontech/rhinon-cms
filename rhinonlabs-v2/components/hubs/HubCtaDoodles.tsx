import { DrawIn } from '@/components/doodles/DrawIn';
import { PaperPlane, Sparkle } from '@/components/doodles/HubDoodles';

/**
 * White doodles for the blue CTA panel on the hubs: a paper plane looping through the
 * empty right-hand side of the panel ("send us your project"). Desktop only, so it
 * never sits on top of the copy.
 */
export function HubCtaDoodles() {
  return (
    <DrawIn className="pointer-events-none absolute inset-y-0 right-4 hidden w-[34%] max-w-[420px] items-center lg:flex xl:right-10">
      <div className="relative w-full">
        <PaperPlane color="#FFFFFF" className="h-auto w-full opacity-90" />
        <Sparkle fill="#D4FF8A" stroke="#FFFFFF" className="absolute -top-6 right-[38%] w-8" wait={1.1} />
        <Sparkle fill="transparent" stroke="#FFFFFF" className="absolute bottom-2 left-[22%] w-6" wait={1.3} />
      </div>
    </DrawIn>
  );
}
