import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useChair } from '../../context/ChairContext'
import { COMMITTEE_OPTIONS, OTHER_COMMITTEE_VALUE } from '../../constants/committees'
import { MUN07_IV_ALLOCATION_COMMITTEES } from '../../constants/mun07Allocations'

function getCommitteeLabel(value: string): string {
  const opt = COMMITTEE_OPTIONS.find((o) => o.value === value)
  return opt ? opt.label : value
}

interface Props {
  onClose?: () => void
}

export default function ChairCommitteeTopic({ onClose }: Props) {
  const { committee, topics, universe, chairName, chairEmail, conferences, activeConferenceId, setConferenceName, setCommittee, setTopicAtIndex, setUniverse, setChairName, setChairEmail, currentPresetId, currentPresetAllocationCommittees, setPresetAllocationCommittees } = useChair()
  const currentConf = conferences.find((c) => c.id === activeConferenceId)

  const selectedPreset = useMemo(() => {
    const found = COMMITTEE_OPTIONS.find((o) => o.value === committee)
    return found ? committee : committee ? OTHER_COMMITTEE_VALUE : ''
  }, [committee])

  const handleCommitteeSelect = (value: string) => {
    if (value === OTHER_COMMITTEE_VALUE) setCommittee('')
    else setCommittee(value)
  }

  return (
    <motion.section
      className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]/95 px-3 py-3 sm:px-4 sm:py-4 md:px-5 md:py-5 shadow-[var(--shadow-card)] overflow-hidden"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]">
        <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-[var(--brand-soft)] blur-3xl" />
        <div className="absolute -left-16 bottom-[-3rem] h-40 w-40 rounded-full bg-[var(--accent-soft)] blur-3xl" />
      </div>

      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Committee setup
          </p>
          <h3 className="text-lg sm:text-xl font-semibold text-[var(--text)] flex items-center gap-2">
            📌 Committee & topic canvas
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-xl">
            Lock in your committee, topics, and chair details once – everything else in the Chair Room will follow.
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-[var(--text-muted)] hover:text-[var(--text)] text-xs border border-transparent hover:border-[var(--border)] rounded-full px-2 py-1"
          >
            Close
          </button>
        )}
      </div>

      <div className="grid gap-4 md:gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--border)]/80 bg-[var(--bg-elevated)]/70 px-3 py-3 sm:px-4 sm:py-4">
            {currentConf && (
              <label className="block mb-3">
                <span className="text-[11px] text-[var(--text-muted)] block mb-1.5">
                  Conference name
                </span>
                <input
                  type="text"
                  value={currentConf.name}
                  onChange={(e) => setConferenceName(currentConf.id, e.target.value)}
                  placeholder="e.g. SEAMUN 2025"
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text)] placeholder-[var(--text-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  aria-label="Conference name"
                />
              </label>
            )}

            <label className="block">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] text-[var(--text-muted)]">Committee preset</span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Real + crisis + GA + more
                </span>
              </div>
              <select
                value={selectedPreset}
                onChange={(e) => handleCommitteeSelect(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                aria-label="Committee"
              >
                <option value="">Select committee…</option>
                {COMMITTEE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
                <option value={OTHER_COMMITTEE_VALUE}>Other (custom)</option>
              </select>
            </label>

            {selectedPreset === OTHER_COMMITTEE_VALUE && (
              <label className="block mt-3" htmlFor="chair-committee-custom">
                <span className="text-[11px] text-[var(--text-muted)] block mb-1.5">
                  Custom committee name
                </span>
                <input
                  id="chair-committee-custom"
                  name="committee-custom"
                  type="text"
                  value={committee}
                  onChange={(e) => setCommittee(e.target.value)}
                  placeholder="e.g. Joint Crisis Cabinet – Galactic Security Council"
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text)] placeholder-[var(--text-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  aria-label="Custom committee name"
                />
              </label>
            )}

            <label className="block mt-3" htmlFor="chair-universe">
              <span className="text-[11px] text-[var(--text-muted)] block mb-1.5">
                Universe (optional – for fictional committees)
              </span>
              <input
                id="chair-universe"
                name="chair-universe"
                type="text"
                value={universe}
                onChange={(e) => setUniverse(e.target.value)}
                placeholder="e.g. Star Wars, Harry Potter — leave blank for real-world"
                className="w-full px-3 py-2 rounded-lg bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text)] placeholder-[var(--text-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                aria-label="Universe (optional)"
              />
            </label>
          </div>

          <div className="rounded-xl border border-[var(--border)]/70 bg-[var(--bg-elevated)]/70 px-3 py-3 sm:px-4 sm:py-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] text-[var(--text-muted)]">
                Committee topics (up to 3)
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">
                Shown across delegates + flow
              </span>
            </div>
            <div className="space-y-2">
              {[0, 1, 2].map((i) => (
                <input
                  key={i}
                  id={`chair-topic-${i}`}
                  name={`chair-topic-${i}`}
                  type="text"
                  value={topics?.[i] ?? ''}
                  onChange={(e) => setTopicAtIndex(i, e.target.value)}
                  placeholder={
                    i === 0
                      ? 'Primary topic — the one you will most likely start with'
                      : `Topic ${i + 1} (optional)`
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text)] placeholder-[var(--text-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--border)]/70 bg-[var(--bg-elevated)]/85 px-3 py-3 sm:px-4 sm:py-4">
            <h4 className="text-sm font-semibold text-[var(--text)] mb-2">👤 Chair details</h4>
            <p className="text-[11px] text-[var(--text-muted)] mb-3">
              These stay in the header so delegates and co‑chairs always know who to reach.
            </p>
            <label className="block mb-3" htmlFor="chair-name">
              <span className="text-[11px] text-[var(--text-muted)] block mb-1.5">
                Chair name (optional)
              </span>
              <input
                id="chair-name"
                name="chair-name"
                type="text"
                value={chairName}
                onChange={(e) => setChairName(e.target.value)}
                placeholder="e.g. Jane Smith"
                className="w-full px-3 py-2 rounded-lg bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text)] placeholder-[var(--text-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                aria-label="Chair name"
              />
            </label>
            <label className="block" htmlFor="chair-email">
              <span className="text-[11px] text-[var(--text-muted)] block mb-1.5">
                Chair email (optional)
              </span>
              <input
                id="chair-email"
                name="chair-email"
                type="email"
                value={chairEmail}
                onChange={(e) => setChairEmail(e.target.value)}
                placeholder="e.g. chair@conference.org"
                className="w-full px-3 py-2 rounded-lg bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text)] placeholder-[var(--text-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                aria-label="Chair email"
              />
            </label>
          </div>

          {currentPresetId === 'mun07-iv' && (
            <div className="rounded-xl border border-[var(--border)]/70 bg-[var(--bg-elevated)]/85 px-3 py-3 sm:px-4 sm:py-4">
              <span className="text-[11px] text-[var(--text-muted)] block mb-2">
                Preset allocations
              </span>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-xs text-[var(--text)]">
                  <input
                    type="radio"
                    name="preset-alloc-mode"
                    checked={currentPresetAllocationCommittees == null}
                    onChange={() => setPresetAllocationCommittees(undefined)}
                  />
                  <span>All committees (default)</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-[var(--text)]">
                  <input
                    type="radio"
                    name="preset-alloc-mode"
                    checked={
                      Array.isArray(currentPresetAllocationCommittees) &&
                      currentPresetAllocationCommittees.length === 0
                    }
                    onChange={() => setPresetAllocationCommittees([])}
                  />
                  <span>None (use standard UN list)</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-[var(--text)]">
                  <input
                    type="radio"
                    name="preset-alloc-mode"
                    checked={
                      Array.isArray(currentPresetAllocationCommittees) &&
                      currentPresetAllocationCommittees.length > 0
                    }
                    onChange={() => setPresetAllocationCommittees([...MUN07_IV_ALLOCATION_COMMITTEES])}
                  />
                  <span>Selected committees</span>
                </label>
                {Array.isArray(currentPresetAllocationCommittees) &&
                  currentPresetAllocationCommittees.length > 0 && (
                    <div className="mt-1 pl-1.5 flex flex-wrap gap-x-3 gap-y-1">
                      {MUN07_IV_ALLOCATION_COMMITTEES.map((val) => (
                        <label key={val} className="flex items-center gap-1.5 text-[11px] text-[var(--text)]">
                          <input
                            type="checkbox"
                            checked={currentPresetAllocationCommittees.includes(val)}
                            onChange={(e) => {
                              const next = e.target.checked
                                ? [...currentPresetAllocationCommittees, val]
                                : currentPresetAllocationCommittees.filter((c) => c !== val)
                              setPresetAllocationCommittees(next.length > 0 ? next : [])
                            }}
                          />
                          <span>{getCommitteeLabel(val)}</span>
                        </label>
                      ))}
                    </div>
                  )}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  )
}
