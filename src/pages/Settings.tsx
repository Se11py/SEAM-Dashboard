import Breadcrumbs from '../components/Breadcrumbs'
import ThemeSelector from '../components/ThemeSelector'

export default function SettingsPage() {
  return (
    <div className="max-w-[960px] mx-auto px-3 sm:px-6 py-8 sm:py-10 md:py-12 space-y-6">
      <Breadcrumbs items={[{ label: 'Settings' }]} className="mb-2" />
      <header className="space-y-2">
        <h1 className="section-heading">Settings</h1>
        <p className="section-subtitle max-w-xl">
          Control how the dashboard looks and feels. Appearance changes are stored in your browser.
        </p>
      </header>

      <section className="card-block p-4 sm:p-5 space-y-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="min-w-[200px] max-w-lg">
            <h2 className="text-sm sm:text-base font-semibold text-[var(--text)] mb-1">
              Appearance
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Switch between light and dark, and choose a color theme that matches your committee or conference.
            </p>
          </div>
          <div className="flex-shrink-0">
            <ThemeSelector />
          </div>
        </div>
      </section>
    </div>
  )
}

