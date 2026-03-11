import { useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AuthSection from './AuthSection'
import { NAV_ITEMS } from '../constants/navigation'
import { TubelightNavbar } from './TubelightNavbar'
import HelpTour, { HelpButton, type TourStep } from './HelpTour'
import { hasSupabase } from '../lib/supabase'

function getHelpSteps(pathname: string): TourStep[] {
  if (pathname === '/chair') {
    return [
      { target: '[data-tour="app-header"]', title: 'Chair Room quick help', body: 'Use the top navigation to move between tools and keep your flow fast during committee.' },
      { target: '[data-tour="page-content"]', title: 'Chair workspace', body: 'This page centralizes delegates, session flow, motions, voting, and tracking in one place.' },
    ]
  }
  if (pathname === '/delegate') {
    return [
      { target: '[data-tour="app-header"]', title: 'Delegate Dashboard help', body: 'Use the top navigation to switch between prep pages and tools without losing context.' },
      { target: '[data-tour="page-content"]', title: 'Delegate prep tools', body: 'Track country stance, research matrix, sources, resources, and checklist progress here.' },
    ]
  }
  if (pathname === '/guide/chair' || pathname === '/guide/delegate') {
    return [
      { target: '[data-tour="app-header"]', title: 'Setup guide navigation', body: 'Use nav tabs to switch between dashboard and guides as you complete setup tasks.' },
      { target: '[data-tour="page-content"]', title: 'Step-by-step flow', body: 'Work through each section in order and return later anytime; your dashboard data remains available.' },
    ]
  }
  if (pathname === '/about') {
    return [
      { target: '[data-tour="app-header"]', title: 'About this platform', body: 'This page explains what each tool does and where to find it in your conference workflow.' },
      { target: '[data-tour="page-content"]', title: 'Feature overview', body: 'Use this page as a quick index before sharing the app with chairs and delegates.' },
    ]
  }
  if (pathname === '/menu') {
    return [
      { target: '[data-tour="app-header"]', title: 'Mobile menu help', body: 'This page mirrors key navigation links for smaller screens.' },
      { target: '[data-tour="page-content"]', title: 'Open tools quickly', body: 'Tap any item to jump directly to its page; use this as your mobile command center.' },
    ]
  }
  return [
    { target: '[data-tour="app-header"]', title: 'Welcome to SEAMUNs Dashboard', body: 'Use the top navigation to move between Chair tools, Delegate prep, Globe, and guides.' },
    { target: '[data-tour="page-content"]', title: 'Your working area', body: 'Each page focuses on one part of conference prep or live committee management.' },
  ]
}

export default function Layout() {
  const { pathname } = useLocation()
  const [tourOpen, setTourOpen] = useState(false)
  const helpSteps = useMemo(() => getHelpSteps(pathname), [pathname])
  const showGlobalHelp = pathname !== '/globe'

  return (
    <div className="min-h-screen flex flex-col">
      {showGlobalHelp && (
        <>
          <div className="fixed right-3 bottom-3 sm:right-4 sm:bottom-4 z-[60]">
            <div className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] shadow-lg p-0.5">
              <HelpButton onClick={() => setTourOpen(true)} />
            </div>
          </div>
          <HelpTour steps={helpSteps} isOpen={tourOpen} onClose={() => setTourOpen(false)} />
        </>
      )}
      <header data-tour="app-header" className="sticky top-0 z-40 bg-[var(--bg-elevated)]/95 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-[1600px] mx-auto px-2 sm:px-4 relative flex items-center justify-center min-h-0">
          <TubelightNavbar items={NAV_ITEMS} />
          {hasSupabase && (
            <div className="absolute right-2 sm:right-4 flex items-center gap-0.5 sm:gap-2 py-1.5 sm:py-2">
              <AuthSection />
            </div>
          )}
        </div>
      </header>
      <main data-tour="page-content" className="main-content flex-1 min-w-0 pb-8 sm:pb-10">
        <Outlet />
      </main>
    </div>
  )
}
