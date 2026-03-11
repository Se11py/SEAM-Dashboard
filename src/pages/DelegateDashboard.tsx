import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { DelegateProvider, useDelegate } from '../context/DelegateContext'
import { useSupabaseAuth } from '../context/SupabaseAuthContext'
import {
  Globe,
  FileText,
  BookOpen,
  CheckSquare,
  Clock,
  Users,
  Link as LinkIcon,
  PanelLeftClose,
  PanelLeft,
  ChevronLeft,
  ChevronRight,
  Settings,
} from 'lucide-react'
import DelegateCountry from '../components/delegate/DelegateCountry'
import DelegateMatrix from '../components/delegate/DelegateMatrix'
import DelegatePrep from '../components/delegate/DelegatePrep'
import DelegateSources from '../components/delegate/DelegateSources'
import DelegateResources from '../components/delegate/DelegateResources'
import DelegateChecklist from '../components/delegate/DelegateChecklist'
import DelegateCountdown from '../components/delegate/DelegateCountdown'
import DelegateHowToGuide from '../components/DelegateHowToGuide'
import DelegateSetupChecklist from '../components/delegate/DelegateSetupChecklist'
import DelegateConferenceSelector from '../components/delegate/DelegateConferenceSelector'
import OfficialUnLinks from '../components/OfficialUnLinks'

const SIDEBAR_KEY = 'seamuns-dashboard-delegate-sidebar-expanded'

const DELEGATE_SECTION_IDS = ['country', 'countdown', 'matrix', 'prep', 'sources', 'resources', 'checklist', 'links'] as const

// Order: identity & timing → committees → prep → before conference → links
const sections = [
  { id: 'country', label: '🌍 Country & Stance', icon: Globe },
  { id: 'countdown', label: '⏱️ Countdown', icon: Clock },
  { id: 'matrix', label: '📊 Committee Matrix', icon: Users },
  { id: 'prep', label: '📝 Prep Template', icon: FileText },
  { id: 'sources', label: '🔗 Trusted & Nation Sources', icon: LinkIcon },
  { id: 'resources', label: '📚 Chair Report & Resources', icon: BookOpen },
  { id: 'checklist', label: '✅ Checklist', icon: CheckSquare },
  { id: 'links', label: '🔗 Official links', icon: LinkIcon },
]

function DelegateDashboardContent({ active, setActive }: { active: string; setActive: (id: string) => void }) {
  const [showSettings, setShowSettings] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    try { return localStorage.getItem(SIDEBAR_KEY) !== 'false' } catch { return true }
  })
  const { saveToAccount, isLoaded } = useDelegate()

  useEffect(() => {
    try { localStorage.setItem(SIDEBAR_KEY, String(sidebarOpen)) } catch {}
  }, [sidebarOpen])

  useEffect(() => {
    if (isLoaded) saveToAccount()
  }, [active, isLoaded, saveToAccount])

  const idx = sections.findIndex((s) => s.id === active)
  const prev = idx > 0 ? sections[idx - 1] : null
  const next = idx < sections.length - 1 ? sections[idx + 1] : null

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col flex-shrink-0 border-r border-[var(--border)] bg-[var(--bg-elevated)] transition-[width] duration-200 ${
          sidebarOpen ? 'w-[13rem]' : 'w-12'
        }`}
      >
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-2 px-1.5">
          <div>
            {sections.map(({ id, label, icon: Icon }) => {
              const isActive = active === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActive(id)}
                  title={sidebarOpen ? undefined : label}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium transition-colors ${
                    sidebarOpen ? '' : 'justify-center'
                  } ${
                    isActive
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-card)]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  {sidebarOpen && <span className="truncate">{label}</span>}
                </button>
              )
            })}
          </div>
          <div className="mt-3 pt-2 border-t border-[var(--border)]">
            <button
              type="button"
              onClick={() => setShowSettings((v) => !v)}
              title={sidebarOpen ? undefined : 'Settings'}
              className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-card)] ${
                sidebarOpen ? '' : 'justify-center'
              }`}
            >
              <Settings className="w-3.5 h-3.5 shrink-0" />
              {sidebarOpen && <span>Settings</span>}
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
              className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-card)] mt-1 ${
                sidebarOpen ? '' : 'justify-center'
              }`}
            >
              {sidebarOpen ? <PanelLeftClose className="w-3.5 h-3.5 shrink-0" /> : <PanelLeft className="w-3.5 h-3.5 shrink-0" />}
              {sidebarOpen && <span>Collapse</span>}
            </button>
          </div>
        </nav>
      </aside>

      {/* Main content with delegate setup mini-navbar on the right */}
      <main className="flex-1 min-w-0 overflow-auto">
        <div className="p-3 sm:p-4 md:p-6 max-w-5xl mx-auto">
          {/* Mobile section picker */}
          <motion.div
            className="lg:hidden mb-4 flex items-center gap-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <select
              value={active}
              onChange={(e) => setActive(e.target.value)}
              className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-sm text-[var(--text)]"
              aria-label="Select Delegate Dashboard section"
            >
              {sections.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowSettings((v) => !v)}
              className="px-3 py-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-xs text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              Settings
            </button>
          </motion.div>

          {/* Prev / Next navigation */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <button
              type="button"
              onClick={() => prev && setActive(prev.id)}
              disabled={!prev}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-elevated)] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{prev?.label ?? 'Previous'}</span>
              <span className="sm:hidden">Prev</span>
            </button>
            <span className="text-xs font-medium text-[var(--text-muted)]">
              {sections.find((s) => s.id === active)?.label}
            </span>
            <button
              type="button"
              onClick={() => next && setActive(next.id)}
              disabled={!next}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-elevated)] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span className="hidden sm:inline">{next?.label ?? 'Next'}</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Content + mini navbar layout */}
          <div className="flex flex-col lg:flex-row items-start gap-4">
            {/* Left: active section content */}
            <div className="flex-1 min-w-0">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                {active === 'country' && <DelegateCountry />}
                {active === 'matrix' && <DelegateMatrix />}
                {active === 'prep' && <DelegatePrep />}
                {active === 'sources' && <DelegateSources />}
                {active === 'links' && (
                  <div className="card-block p-4 sm:p-6">
                    <OfficialUnLinks showHeading={true} />
                  </div>
                )}
                {active === 'resources' && <DelegateResources />}
                {active === 'checklist' && <DelegateChecklist />}
                {active === 'countdown' && <DelegateCountdown />}
                <DelegateHowToGuide />
              </motion.div>
            </div>

            {/* Right: delegate setup mini-navbar (sticky on scroll) */}
            <div className="w-full lg:w-[220px] xl:w-[240px] lg:flex-shrink-0 lg:sticky lg:top-0">
              <DelegateSetupChecklist onOpenSettings={() => setShowSettings(true)} />
              {showSettings && (
                <div className="mt-3 card-block p-3">
                  <DelegateConferenceSelector />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function DelegateDashboard() {
  const { user } = useSupabaseAuth()
  const userId = user?.uid ?? null
  const location = useLocation()
  const navigate = useNavigate()
  const hashToSection = (): string => {
    const hash = location.hash.replace(/^#/, '')
    return hash && DELEGATE_SECTION_IDS.includes(hash as (typeof DELEGATE_SECTION_IDS)[number]) ? hash : 'country'
  }
  const [active, setActive] = useState(() => hashToSection())

  useEffect(() => {
    const fromHash = hashToSection()
    setActive((prev) => (fromHash !== prev ? fromHash : prev))
  }, [location.hash])

  useEffect(() => {
    const target = `${location.pathname}#${active}`
    if (location.pathname + (location.hash || '') !== target) {
      navigate(target, { replace: true })
    }
  }, [active, location.pathname, location.hash, navigate])

  return (
    <DelegateProvider userId={userId}>
      <DelegateDashboardContent active={active} setActive={setActive} />
    </DelegateProvider>
  )
}
