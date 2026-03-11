export default function DesignInstructions() {
  return (
    <section
      aria-labelledby="design-instructions-heading"
      className="relative max-w-5xl mx-auto px-3 sm:px-6 py-10 sm:py-14 md:py-16"
    >
      {/* Soft pastel band to echo the guidelines' blue background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[#DFF2FC]/60"
      />

      <header className="relative mb-8 sm:mb-10 md:mb-12 flex flex-col sm:flex-row gap-4 sm:items-end">
        <div className="flex-1 text-left">
          <p className="text-[10px] tracking-[0.18em] uppercase text-[var(--text-muted)] mb-2">
            Design guidelines
          </p>
          <h2
            id="design-instructions-heading"
            className="section-heading mb-2 text-[var(--text)]"
          >
            🧭 Design Instructions: avoiding the “AI‑generated” look
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-xl">
            How we design pages that feel intentional, slightly imperfect, and emotionally
            grounded—rather than like an auto‑generated template.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 shadow-[var(--shadow-card)] text-[10px] text-[var(--text-muted)]">
          <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
          <span>Use before shipping new layouts</span>
        </div>
      </header>

      <div className="relative grid gap-4 sm:gap-5 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.1fr)]">
        {/* Left column: core principles */}
        <div className="space-y-4 sm:space-y-5">
          {/* 1. Layout & Composition + Cards */}
          <article className="card-block p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-[var(--text)] mb-2">
              1. Layout, rhythm & components
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-3">
              Layout should feel like a conversation, not a grid generator: sections can rhyme,
              but they shouldn&apos;t duplicate each other.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold text-[var(--text)] mb-1.5">
                  ✅ Do
                </p>
                <ul className="space-y-1 text-[11px] text-[var(--text-muted)]">
                  <li>Use asymmetry or staggered sections to create rhythm.</li>
                  <li>Alternate background tones or vertical spacing per section.</li>
                  <li>Vary card heights and corner radii to avoid robotic symmetry.</li>
                  <li>Let one element break the grid slightly (a badge, CTA, or note).</li>
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[var(--text)] mb-1.5">
                  🚫 Avoid
                </p>
                <ul className="space-y-1 text-[11px] text-[var(--text-muted)]">
                  <li>Perfectly mirrored layouts in every section.</li>
                  <li>Copy‑pasted rows of identical cards and paddings.</li>
                  <li>Filler sections that repeat structure without new content.</li>
                </ul>
              </div>
            </div>
          </article>

          {/* 2. Typography & color */}
          <article className="card-block p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-[var(--text)] mb-2">
              2. Typography & color
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-3">
              Type and color should feel confident but quiet—UN‑like, legible, and restrained.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 items-start">
              <div className="space-y-1 text-[11px] text-[var(--text-muted)]">
                <p className="font-semibold text-[var(--text)] text-[11px] mb-1.5">
                  Type
                </p>
                <ul className="space-y-1">
                  <li>Use the display font for headings; body font for all long text.</li>
                  <li>Stick to 2–3 heading sizes that feel natural across breakpoints.</li>
                  <li>Use weight and letter‑spacing for contrast, not giant font‑size jumps.</li>
                </ul>
              </div>
              <div className="space-y-1 text-[11px] text-[var(--text-muted)]">
                <p className="font-semibold text-[var(--text)] text-[11px] mb-1.5">
                  Color
                </p>
                <ul className="space-y-1">
                  <li>Use pastel blue (`#DFF2FC` / `--bg-base`) as the main canvas.</li>
                  <li>Anchor contrast with navy text and UN blue accents.</li>
                  <li>Add gradients or shadows only where you want the eye to land.</li>
                </ul>
              </div>
            </div>
          </article>

          {/* 3. Buttons & microcopy */}
          <article className="card-block p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[var(--text)]">
                3. Buttons & interactions
              </h3>
              <div className="hidden sm:inline-flex items-center gap-2">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand)] text-white px-3 py-1.5 text-[11px] shadow-sm hover:shadow-md transition-shadow"
                >
                  Start chair setup
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] px-3 py-1.5 text-[11px] hover:bg-[var(--bg-card)] transition-colors"
                >
                  See delegate checklist
                </button>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Use a single primary style and one secondary. Every label should say exactly what
              happens next.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 text-[11px] text-[var(--text-muted)]">
              <div className="space-y-1">
                <p className="font-semibold text-[var(--text)] text-[11px]">✅ Do</p>
                <ul className="space-y-1">
                  <li>“Start chair setup guide”</li>
                  <li>“Open UN Treaty Collection”</li>
                  <li>“View delegate matrix”</li>
                </ul>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-[var(--text)] text-[11px]">🚫 Avoid</p>
                <ul className="space-y-1">
                  <li>Generic “Get started” on every hero.</li>
                  <li>Duplicate CTAs with different wording.</li>
                  <li>Harsh glows or unrealistic drop‑shadows.</li>
                </ul>
              </div>
            </div>
          </article>
        </div>

        {/* Right column: imagery, texture, and checklist */}
        <aside className="space-y-4 sm:space-y-5 md:mt-4">
          <article className="card-block p-4 sm:p-5 relative overflow-hidden">
            <div
              aria-hidden
              className="absolute -right-10 -top-10 h-24 w-24 rounded-full border border-dashed border-[var(--brand-soft)]"
            />
            <div
              aria-hidden
              className="absolute -left-8 bottom-0 h-16 w-16 rounded-full bg-[var(--brand-soft)]/40"
            />
            <h3 className="text-sm font-semibold text-[var(--text)] mb-2">
              4. Visuals, motion & texture
            </h3>
            <ul className="space-y-1.5 text-[11px] sm:text-xs text-[var(--text-muted)]">
              <li>Mix clean UI with at least one real‑world cue (photo, quote, or doodle).</li>
              <li>Use subtle 300–500ms animations, with slightly varied directions and delays.</li>
              <li>Add small imperfections: off‑center accents, layered shapes, or gentle noise.</li>
              <li>Avoid generic 3D blobs, mismatched icon packs, and neon gradients.</li>
            </ul>
          </article>

          <article className="card-block p-3.5 sm:p-4">
            <p className="text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)] mb-1.5">
              Final polish checklist
            </p>
            <ul className="space-y-1.5 text-[11px] sm:text-xs text-[var(--text-muted)]">
              <li>☑ Text contrast passes accessibility.</li>
              <li>☑ No repeated section structure appears twice in a row.</li>
              <li>☑ Typography hierarchy feels natural and consistent.</li>
              <li>☑ Hover effects are present but not identical everywhere.</li>
              <li>☑ Buttons and icons share the same visual language.</li>
              <li>☑ At least one element feels genuinely human, not stock.</li>
            </ul>
            <p className="mt-3 text-[11px] text-[var(--text-muted)]">
              Designs that feel human tell a small story through hierarchy, restraint, and
              intent. Keep everything functional, but let personality sneak through.
            </p>
          </article>
        </aside>
      </div>
    </section>
  )
}

