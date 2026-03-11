import { useState } from 'react'
import { useDelegate } from '../../context/DelegateContext'
import { CheckSquare, Square, ChevronDown, ChevronUp } from 'lucide-react'

interface Props {
  onOpenSettings?: () => void
}

/**
 * Setup checklist that auto-updates based on actual delegate dashboard state.
 */
export default function DelegateSetupChecklist({ onOpenSettings }: Props) {
  const [open, setOpen] = useState(true)
  const {
    name,
    country,
    countdownDate,
    conferenceEndDate,
    positionPaperDeadline,
    committeeMatrixEntries,
    committees,
    trustedSources,
    nationSources,
    uploadedResources,
  } = useDelegate()

  const hasConferenceName = (name?.trim().length ?? 0) > 0 && name?.trim() !== 'New Conference'
  const hasCountry = (country?.trim().length ?? 0) > 0
  const hasCountdown =
    (countdownDate?.trim().length ?? 0) > 0 ||
    (conferenceEndDate?.trim().length ?? 0) > 0 ||
    (positionPaperDeadline?.trim().length ?? 0) > 0
  const hasMatrix =
    (committeeMatrixEntries?.length ?? 0) > 0 || (committees?.length ?? 0) > 0
  const hasSources =
    (trustedSources?.length ?? 0) > 0 ||
    (nationSources?.length ?? 0) > 0 ||
    (uploadedResources?.length ?? 0) > 0

  const steps = [
    { id: 'conference', done: !!hasConferenceName, label: 'Conference name' },
    { id: 'country', done: !!hasCountry, label: 'Country' },
    { id: 'countdown', done: !!hasCountdown, label: 'Countdown date(s)' },
    { id: 'matrix', done: !!hasMatrix, label: 'Committee matrix' },
    { id: 'sources', done: !!hasSources, label: 'Sources (optional)' },
  ]
  const doneCount = steps.filter((s) => s.done).length
  const total = steps.length

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full px-2.5 py-2 flex items-center justify-between gap-2 hover:bg-[var(--bg-elevated)]/50 text-left transition-colors"
        aria-expanded={open}
      >
        <span className="text-[13px] font-medium text-[var(--text)] flex items-center gap-1.5">
          {doneCount === total
            ? <CheckSquare className="w-3.5 h-3.5 shrink-0 fill-[var(--success)] text-[var(--success)]" />
            : <Square className="w-3.5 h-3.5 shrink-0 text-[var(--text-muted)]" />}
          Delegate setup
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
          {doneCount}/{total}
          {open ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </span>
      </button>

      {open && (
        <div className="border-t border-[var(--border)] px-2.5 py-1.5">
          <ul className="space-y-0.5">
            {steps.map((step) => (
              <li
                key={step.id}
                className={`flex items-center gap-2 text-[11px] ${
                  step.done ? 'text-[var(--text-muted)]' : 'text-[var(--text)]'
                }`}
              >
                {step.done ? (
                  <CheckSquare className="w-3 h-3 fill-[var(--success)] text-[var(--success)] shrink-0" />
                ) : (
                  <Square className="w-3 h-3 text-[var(--text-muted)] shrink-0" />
                )}
                <span className={step.done ? 'line-through truncate' : 'truncate'}>{step.label}</span>
              </li>
            ))}
          </ul>
          {onOpenSettings && (
            <div className="mt-2 pt-2 border-t border-[var(--border)]/60">
              <button
                type="button"
                onClick={onOpenSettings}
                className="text-[10px] font-medium text-[var(--accent)] hover:underline"
              >
                Conference →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
