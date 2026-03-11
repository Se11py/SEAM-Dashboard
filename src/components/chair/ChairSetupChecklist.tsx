import { useState } from 'react'
import { useChair } from '../../context/ChairContext'
import { CheckSquare, Square, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react'

const SETUP_STEPS = [
  { id: 'setup-conference-name', label: 'Conference name' },
  { id: 'setup-committee', label: 'Committee' },
  { id: 'setup-topics', label: 'Topic(s)' },
  { id: 'setup-delegates', label: 'Delegates' },
  { id: 'setup-chair-name', label: 'Chair name' },
  { id: 'setup-room', label: 'Digital room' },
  { id: 'setup-rules', label: 'Rules of procedure' },
  { id: 'setup-speakers-time', label: 'Speaking time' },
]

interface Props {
  onOpenSettings?: () => void
}

export default function ChairSetupChecklist({ onOpenSettings }: Props) {
  const [open, setOpen] = useState(true)
  const { toggleSetupStep, isSetupStepDone, resetSetupChecklist } = useChair()
  const doneCount = SETUP_STEPS.filter((s) => isSetupStepDone(s.id)).length

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full px-2.5 py-2 flex items-center justify-between gap-2 hover:bg-[var(--bg-elevated)]/50 text-left transition-colors"
        aria-expanded={open}
      >
        <span className="text-[13px] font-medium text-[var(--text)] flex items-center gap-1.5">
          {doneCount === SETUP_STEPS.length
            ? <CheckSquare className="w-3.5 h-3.5 shrink-0 fill-[var(--success)] text-[var(--success)]" />
            : <Square className="w-3.5 h-3.5 shrink-0 text-[var(--text-muted)]" />}
          Chair setup
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
          {doneCount}/{SETUP_STEPS.length}
          {open ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </span>
      </button>

      {open && (
        <div className="border-t border-[var(--border)] px-2.5 py-1.5">
          <ul className="space-y-0.5">
            {SETUP_STEPS.map((step) => {
              const done = isSetupStepDone(step.id)
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => toggleSetupStep(step.id)}
                    role="checkbox"
                    aria-checked={done}
                    aria-label={step.label}
                    className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors ${
                      done ? 'bg-[var(--success)]/10' : 'hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    <span className="shrink-0">
                      {done
                        ? <CheckSquare className="w-3 h-3 fill-[var(--success)] text-[var(--success)]" />
                        : <Square className="w-3 h-3 text-[var(--text-muted)]" />}
                    </span>
                    <span className={`text-[11px] truncate ${done ? 'line-through text-[var(--text-muted)]' : 'text-[var(--text)]'}`}>
                      {step.label}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="mt-2 pt-2 border-t border-[var(--border)]/60 flex items-center justify-between gap-1 flex-wrap">
            {onOpenSettings && (
              <button
                type="button"
                onClick={onOpenSettings}
                className="text-[10px] font-medium text-[var(--accent)] hover:underline"
              >
                Settings →
              </button>
            )}
            <button
              type="button"
              onClick={resetSetupChecklist}
              className="flex items-center gap-1 px-1.5 py-1 rounded text-[10px] font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-elevated)] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
