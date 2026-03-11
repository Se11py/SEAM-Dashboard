import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { ChairProvider, useChair } from '../context/ChairContext'
import { useSupabaseAuth } from '../context/SupabaseAuthContext'
import {
  LayoutGrid,
  Users,
  FileText,
  ScrollText,
  Vote,
  BookOpen,
  ListOrdered,
  Play,
  Mic,
  AlertTriangle,
  Archive,
  Settings,
  Link as LinkIcon,
  CheckSquare,
  ListChecks,
  Trophy,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  PanelLeftClose,
  PanelLeft,
} from 'lucide-react'
import ChairRoomView from '../components/chair/ChairRoomView'
import ChairDelegates from '../components/chair/ChairDelegates'
import ChairMotions from '../components/chair/ChairMotions'
import ChairResolutions from '../components/chair/ChairResolutions'
import ChairVoting from '../components/chair/ChairVoting'
import ChairCommitteeTopic from '../components/chair/ChairCommitteeTopic'
import ChairScore from '../components/chair/ChairScore'
import ChairRollCall from '../components/chair/ChairRollCall'
import ChairSession from '../components/chair/ChairSession'
import ChairSpeakers from '../components/chair/ChairSpeakers'
import ActiveSpeakerBar from '../components/chair/ActiveSpeakerBar'
import ActiveSessionBar from '../components/chair/ActiveSessionBar'
import ActiveVotingBar from '../components/chair/ActiveVotingBar'
import ChairCrisis from '../components/chair/ChairCrisis'
import ChairArchive from '../components/chair/ChairArchive'
import ChairDelegateTracker from '../components/chair/ChairDelegateTracker'
import ChairFlowChecklist from '../components/chair/ChairFlowChecklist'
import ChairPrepChecklist from '../components/chair/ChairPrepChecklist'
import ChairSetupChecklist from '../components/chair/ChairSetupChecklist'
import ChairConferenceSelector from '../components/chair/ChairConferenceSelector'
import ChairRandomizer from '../components/chair/ChairRandomizer'
import OfficialUnLinks from '../components/OfficialUnLinks'

const SIDEBAR_KEY = 'seamuns-dashboard-sidebar-expanded'

const sections = [
  { id: 'committee', label: 'Committee & Topic', icon: BookOpen, group: 'Setup' },
  { id: 'prep', label: 'Prep checklist', icon: ListChecks, group: 'Setup' },
  { id: 'flow', label: 'Flow checklist', icon: CheckSquare, group: 'Setup' },
  { id: 'delegates', label: 'Delegates', icon: Users, group: 'Setup' },
  { id: 'room', label: 'Digital Room', icon: LayoutGrid, group: 'Setup' },
  { id: 'rollcall', label: 'Roll Call', icon: ListOrdered, group: 'Session' },
  { id: 'session', label: 'Session timer', icon: Play, group: 'Session' },
  { id: 'speakers', label: 'Speakers list', icon: Mic, group: 'Session' },
  { id: 'motions', label: 'Motions & Points', icon: FileText, group: 'Session' },
  { id: 'voting', label: 'Voting', icon: Vote, group: 'Session' },
  { id: 'resolutions', label: 'Resolutions', icon: ScrollText, group: 'Tracking' },
  { id: 'score', label: 'Point tracker', icon: ListOrdered, group: 'Tracking' },
  { id: 'tracker', label: 'Delegate tracker', icon: Trophy, group: 'Tracking' },
  { id: 'archive', label: 'Archive', icon: Archive, group: 'Tracking' },
  { id: 'randomizer', label: 'Random picker', icon: Shuffle, group: 'Tools' },
  { id: 'crisis', label: 'Crisis', icon: AlertTriangle, group: 'Tools' },
  { id: 'links', label: 'Official links', icon: LinkIcon, group: 'Tools' },
] as const

type SectionId = (typeof sections)[number]['id']

const SECTION_IDS = sections.map((s) => s.id)
const GROUPS = ['Setup', 'Session', 'Tracking', 'Tools'] as const

function ChairRoomContent({ active, setActive }: { active: string; setActive: (id: string) => void }) {
  const goToSpeakers = () => setActive('speakers')
  const goToSession = () => setActive('session')
  const goToVoting = () => setActive('voting')
  const [showSettings, setShowSettings] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    try { return localStorage.getItem(SIDEBAR_KEY) !== 'false' } catch { return true }
  })
  const { saveToAccount, isLoaded } = useChair()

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
          {GROUPS.map((group, gi) => (
            <div key={group} className={gi > 0 ? 'mt-3 pt-2 border-t border-[var(--border)]' : ''}>
              {sidebarOpen && (
                <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {group}
                </p>
              )}
              {sections.filter((s) => s.group === group).map(({ id, label, icon: Icon }) => {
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
          ))}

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

      {/* Main content with chair setup mini-navbar on the right */}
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

          {/* Active bars (session, voting, speaker) */}
          <motion.div
            className="space-y-2 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.05 }}
          >
            <ActiveSessionBar onSessionClick={goToSession} />
            <ActiveVotingBar onVotingClick={goToVoting} />
            <ActiveSpeakerBar onSpeakersClick={goToSpeakers} />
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
                {active === 'prep' && <ChairPrepChecklist />}
                {active === 'flow' && <ChairFlowChecklist />}
                {active === 'room' && <ChairRoomView />}
                {active === 'delegates' && <ChairDelegates />}
                {active === 'motions' && <ChairMotions />}
                {active === 'resolutions' && <ChairResolutions />}
                {active === 'voting' && <ChairVoting />}
                {active === 'committee' && <ChairCommitteeTopic />}
                {active === 'score' && <ChairScore />}
                {active === 'rollcall' && <ChairRollCall />}
                {active === 'session' && <ChairSession />}
                {active === 'speakers' && <ChairSpeakers />}
                {active === 'randomizer' && <ChairRandomizer />}
                {active === 'crisis' && <ChairCrisis />}
                {active === 'tracker' && <ChairDelegateTracker />}
                {active === 'archive' && <ChairArchive />}
                {active === 'links' && (
                  <div className="card-block p-4 sm:p-6">
                    <OfficialUnLinks showHeading={true} />
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right: chair setup mini-navbar (sticky on scroll) */}
            <div className="w-full lg:w-[220px] xl:w-[240px] lg:flex-shrink-0 lg:sticky lg:top-0">
              <ChairSetupChecklist onOpenSettings={() => setShowSettings(true)} />
              {showSettings && (
                <div className="mt-3 card-block p-3">
                  <ChairConferenceSelector />
                  <ChairCommitteeTopic onClose={() => setShowSettings(false)} />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function ChairRoom() {
  const { user } = useSupabaseAuth()
  const userId = user?.uid ?? null
  const location = useLocation()
  const navigate = useNavigate()

  const hashToSection = (): string => {
    const hash = location.hash.replace(/^#/, '')
    return SECTION_IDS.includes(hash as SectionId) ? hash : 'committee'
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
    <ChairProvider userId={userId}>
      <ChairRoomContent active={active} setActive={setActive} />
    </ChairProvider>
  )
}
