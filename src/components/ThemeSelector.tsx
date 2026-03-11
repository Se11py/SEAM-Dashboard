import { Palette, Sun, Moon } from 'lucide-react'
import { useTheme, DEFAULT_COLOR_THEME_ID } from '../context/ThemeContext'

/** Theme selector aligned with seamuns.site: Appearance (Light/Dark) + theme colors (Blue, Teal, etc.) */
export default function ThemeSelector() {
  const { colorThemeId, setColorThemeId, colorThemes, colorMode, setColorMode, setThemeId } = useTheme()

  const current = colorThemes.find((c) => c.id === colorThemeId) ?? colorThemes[0]

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--brand-soft)] text-[var(--brand)]">
          <Palette className="w-4 h-4" />
        </span>
        <div className="text-xs text-[var(--text-muted)]">
          <div className="font-medium text-[var(--text)]">Current theme</div>
          <div>
            {colorMode === 'dark' ? 'Dark' : 'Light'} · {current.label}
          </div>
        </div>
      </div>

      <div className="flex gap-1">
        <button
          type="button"
          onClick={() => setColorMode('light')}
          className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            colorMode === 'light'
              ? 'bg-[var(--brand)] text-white shadow-sm'
              : 'text-[var(--text-muted)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-base)] hover:text-[var(--text)]'
          }`}
          aria-pressed={colorMode === 'light'}
        >
          <Sun className="w-4 h-4" />
          Light
        </button>
        <button
          type="button"
          onClick={() => setColorMode('dark')}
          className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            colorMode === 'dark'
              ? 'bg-[var(--brand)] text-white shadow-sm'
              : 'text-[var(--text-muted)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-base)] hover:text-[var(--text)]'
          }`}
          aria-pressed={colorMode === 'dark'}
        >
          <Moon className="w-4 h-4" />
          Dark
        </button>
      </div>

      <div className="border-t border-[var(--border)] pt-2 mt-1">
        <div className="text-xs font-medium text-[var(--text-muted)] mb-1.5">
          Theme color <span className="font-normal">(default: Gold &amp; Blue)</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-64 overflow-y-auto pr-1">
          {colorThemes.map((c) => {
            const isDefault = c.id === DEFAULT_COLOR_THEME_ID
            const isSelected = colorThemeId === c.id
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setColorThemeId(c.id)
                  setThemeId('default')
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-left transition-colors ${
                  isSelected
                    ? 'bg-[var(--brand)] text-white'
                    : 'bg-[var(--bg-elevated)] text-[var(--text)] hover:bg-[var(--bg-base)]'
                }`}
              >
                <span className="text-base flex-shrink-0" aria-hidden>
                  {c.emoji}
                </span>
                <span className="truncate">{c.label}</span>
                {isDefault && (
                  <span
                    className={`ml-auto px-1.5 py-0.5 rounded text-[9px] font-medium flex-shrink-0 ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    }`}
                  >
                    Default
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
