/** Gradient + grid background for the landing hero. Uses UN blue. Fades at bottom for seamless transition. */
export default function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden rounded-none">
      <div className="absolute inset-0 bg-[var(--bg-base)]" />
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background: 'radial-gradient(circle 560px at 50% 200px, rgba(0, 158, 219, 0.25), transparent)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 158, 219, 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 158, 219, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: '18px 18px',
        }}
      />
      {/* Fade to base at bottom for seamless transition into next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{
          background: `linear-gradient(to bottom, transparent, var(--bg-base))`,
        }}
      />
    </div>
  )
}
