import { LayoutDashboard, Gavel, User, Globe,  BookOpen, BookMarked, Settings } from 'lucide-react'

export const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/chair', label: 'Chair Room', icon: Gavel },
  { to: '/delegate', label: 'Delegate Dashboard', icon: User },
  { to: '/globe', label: 'Globe', icon: Globe },
  { to: '/guide/chair', label: 'Chair guide', icon: BookOpen },
  { to: '/guide/delegate', label: 'Delegate guide', icon: BookMarked },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const

export type NavItem = (typeof NAV_ITEMS)[number]
