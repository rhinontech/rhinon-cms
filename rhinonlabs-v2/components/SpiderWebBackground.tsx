const WEB_HUB_X = 720;
const WEB_HUB_Y = 340;
const WEB_SPOKE_COUNT = 18;
const WEB_MAX_RADIUS = 1150;
const WEB_RING_RADII = [56, 112, 178, 254, 342, 442, 554, 678, 814, 962, 1120];

const WEB_SPOKES = Array.from({ length: WEB_SPOKE_COUNT }, (_, i) => {
  const angle = (i * 2 * Math.PI) / WEB_SPOKE_COUNT - Math.PI / 2;
  return {
    x2: Number((WEB_HUB_X + WEB_MAX_RADIUS * Math.cos(angle)).toFixed(1)),
    y2: Number((WEB_HUB_Y + WEB_MAX_RADIUS * Math.sin(angle)).toFixed(1)),
  };
});

const WEB_RINGS = WEB_RING_RADII.map((radius) => {
  const segments: string[] = [];
  for (let i = 0; i < WEB_SPOKE_COUNT; i++) {
    const a1 = (i * 2 * Math.PI) / WEB_SPOKE_COUNT - Math.PI / 2;
    const a2 = (((i + 1) % WEB_SPOKE_COUNT) * 2 * Math.PI) / WEB_SPOKE_COUNT - Math.PI / 2;
    const aMid = a1 + Math.PI / WEB_SPOKE_COUNT;
    const x1 = (WEB_HUB_X + radius * Math.cos(a1)).toFixed(1);
    const y1 = (WEB_HUB_Y + radius * Math.sin(a1)).toFixed(1);
    const cx = (WEB_HUB_X + radius * 0.89 * Math.cos(aMid)).toFixed(1);
    const cy = (WEB_HUB_Y + radius * 0.89 * Math.sin(aMid)).toFixed(1);
    const x2 = (WEB_HUB_X + radius * Math.cos(a2)).toFixed(1);
    const y2 = (WEB_HUB_Y + radius * Math.sin(a2)).toFixed(1);
    if (i === 0) {
      segments.push(`M ${x1} ${y1}`);
    }
    segments.push(`Q ${cx} ${cy} ${x2} ${y2}`);
  }
  segments.push("Z");
  return segments.join(" ");
});

export function SpiderWebBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="#0B0F19" strokeLinecap="round">
          {WEB_SPOKES.map((spoke, index) => (
            <line
              key={`spoke-${index}`}
              x1={WEB_HUB_X}
              y1={WEB_HUB_Y}
              x2={spoke.x2}
              y2={spoke.y2}
              strokeOpacity={index % 2 === 0 ? 0.09 : 0.045}
              strokeWidth={index % 2 === 0 ? 1.05 : 0.98}
            />
          ))}
          {WEB_RINGS.map((d, index) => (
            <path
              key={`ring-${index}`}
              d={d}
              strokeOpacity={index % 2 === 0 ? 0.085 : 0.05}
              strokeWidth={index < 3 ? 0.85 : 1}
            />
          ))}
        </g>
        <circle cx={WEB_HUB_X} cy={WEB_HUB_Y} r="3.5" fill="#0B0F19" fillOpacity="0.12" />
      </svg>
    </div>
  );
}
