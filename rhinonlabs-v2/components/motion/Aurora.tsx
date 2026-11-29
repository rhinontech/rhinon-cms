/** Drifting coral/violet light blooms for the top of a dark panel (ClickUp's Brain glow). */
export function Aurora({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-[620px] overflow-hidden ${className}`}
    >
      <div className="aurora-blob left-[8%] top-[-160px] h-[420px] w-[520px] bg-[#FF6A2B]" />
      <div
        className="aurora-blob left-[38%] top-[-200px] h-[460px] w-[560px] bg-[#9B87F5]"
        style={{ animationDelay: '-6s', animationDuration: '22s' }}
      />
      <div
        className="aurora-blob right-[4%] top-[-140px] h-[380px] w-[460px] bg-[#FD71AF]"
        style={{ animationDelay: '-11s', animationDuration: '26s', opacity: 0.35 }}
      />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-[#0B0C0E]" />
    </div>
  );
}
