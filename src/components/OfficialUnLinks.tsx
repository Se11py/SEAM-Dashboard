import { UN_SOURCES_BY_CATEGORY } from '../constants/unOfficialLinks'

interface Props {
  /** Optional compact layout (e.g. for sidebars) */
  compact?: boolean
  /** Optional heading level override */
  showHeading?: boolean
}

export default function OfficialUnLinks({ compact = false, showHeading = true }: Props) {
  return (
    <section
      aria-labelledby={showHeading ? 'official-un-links-heading' : undefined}
      className={compact ? 'space-y-3' : 'space-y-4'}
    >
      {showHeading && (
        <header className="flex flex-col gap-1 sm:gap-1.5">
          <h2
            id="official-un-links-heading"
            className="section-heading text-[var(--text)] mb-0.5 flex items-center gap-2"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)] text-xs">
              🔗
            </span>
            <span>Official UN links</span>
          </h2>
          <p className="text-[var(--text-muted)] text-xs sm:text-sm max-w-2xl">
            Curated sources from the United Nations system: documents, treaties, main bodies, programmes,
            peacekeeping and more. All links open in a new tab.
          </p>
        </header>
      )}
      <div
        className={
          compact
            ? 'space-y-3'
            : 'grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'
        }
      >
        {UN_SOURCES_BY_CATEGORY.map(({ category, sources }) => (
          <article
            key={category}
            className={
              compact
                ? 'space-y-2'
                : 'card-block p-3.5 sm:p-4 flex flex-col gap-2.5 border-[var(--border)] bg-[var(--bg-card)]'
            }
          >
            <header className="flex items-center justify-between gap-2">
              <h3 className="text-[11px] sm:text-xs font-semibold tracking-wide uppercase text-[var(--text-muted)]">
                {category}
              </h3>
              {!compact && (
                <span className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
                  {sources.length} links
                </span>
              )}
            </header>
            <ul
              className={
                compact
                  ? 'flex flex-wrap gap-1.5'
                  : 'flex flex-col gap-1.5'
              }
            >
              {sources.map(({ name, url }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      compact
                        ? 'inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-1 text-[10px] text-[var(--brand)] hover:bg-[var(--brand-soft)] hover:border-[var(--brand)] transition-colors'
                        : 'group flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs sm:text-sm text-[var(--text)] hover:border-[var(--brand)] hover:bg-[var(--brand-soft)]/60 transition-colors'
                    }
                  >
                    <span className={compact ? 'truncate' : 'truncate font-medium'}>
                      {name}
                    </span>
                    <span
                      className={
                        compact
                          ? 'text-[9px] text-[var(--text-muted)]'
                          : 'ml-1 shrink-0 text-[10px] text-[var(--brand)] group-hover:text-[var(--text)]'
                      }
                      aria-hidden
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
