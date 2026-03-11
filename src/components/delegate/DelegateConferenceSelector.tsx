import { useDelegate } from '../../context/DelegateContext'
import { Plus, Trash2 } from 'lucide-react'
import { PRESET_CONFERENCES } from '../../constants/presetConferences'

export default function DelegateConferenceSelector() {
  const {
    conferences,
    activeConferenceId,
    setActiveConference,
    addConference,
    addConferenceFromPreset,
    removeConference,
    isLoaded,
  } = useDelegate()
  const canRemove = conferences.length > 1

  if (!isLoaded) return null

  return (
    <div className="flex flex-wrap items-center gap-1.5 mb-3 pb-3 border-b border-[var(--border)]">
      <select
        value={activeConferenceId}
        onChange={(e) => setActiveConference(e.target.value)}
        className="min-w-[7rem] px-2 py-1 rounded-md bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text)] text-xs focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        aria-label="Select conference"
      >
        {conferences.map((c) => (
          <option key={c.id} value={c.id}>{c.name || 'Unnamed'}</option>
        ))}
      </select>

      <button
        type="button"
        onClick={addConference}
        className="flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-[var(--accent)] text-white hover:opacity-90 transition-opacity"
      >
        <Plus className="w-3 h-3" /> New
      </button>

      {PRESET_CONFERENCES.length > 0 && (
        <select
          value=""
          onChange={(e) => {
            if (e.target.value) {
              addConferenceFromPreset(e.target.value)
              e.target.value = ''
            }
          }}
          className="px-2 py-1 rounded-md text-[11px] font-medium bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        >
          <option value="">From preset…</option>
          {PRESET_CONFERENCES.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} {p.location ? `(${p.location})` : ''}
            </option>
          ))}
        </select>
      )}

      {canRemove && (
        <button
          type="button"
          onClick={() => removeConference(activeConferenceId)}
          title="Remove conference"
          className="flex items-center px-2 py-1 rounded-md text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--bg-card)] transition-colors"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      )}
    </div>
  )
}
