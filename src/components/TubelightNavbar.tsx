import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '../lib/utils'
import type { NavItem } from '../constants/navigation'

interface TubelightNavbarProps {
  items: readonly NavItem[]
  className?: string
}

export function TubelightNavbar({ items, className }: TubelightNavbarProps) {
  const { pathname } = useLocation()

  const primaryItems = items.filter((item) => item.to !== '/settings')
  const settingsItem = items.find((item) => item.to === '/settings')

  return (
    <nav
      className={cn(
        'bg-[var(--bg-elevated)]/95 border-b border-[var(--border)]',
        className,
      )}
    >
      <div className="max-w-[1600px] mx-auto px-2 sm:px-4">
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1.5 sm:py-2">
          {primaryItems.map((item) => {
            const Icon = item.icon
            const isActive =
              item.to === '/'
                ? pathname === '/'
                : pathname === item.to || pathname.startsWith(item.to + '/')

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors border',
                  isActive
                    ? 'bg-[var(--bg-card)] text-[var(--brand)] border-[var(--brand)] shadow-sm'
                    : 'text-[var(--text-muted)] border-transparent hover:text-[var(--text)] hover:bg-[var(--bg-base)]',
                )}
              >
                <span className="hidden md:inline">{item.label}</span>
                <span className="md:hidden flex items-center justify-center" aria-label={item.label}>
                  <Icon size={18} strokeWidth={2.2} />
                </span>
              </NavLink>
            )
          })}

          {settingsItem && (
            <div className="ml-auto">
              <NavLink
                key={settingsItem.to}
                to={settingsItem.to}
                className={({ isActive }) =>
                  cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap border transition-colors',
                    isActive
                      ? 'bg-[var(--bg-card)] text-[var(--brand)] border-[var(--brand)] shadow-sm'
                      : 'text-[var(--text-muted)] border-[var(--border)] hover:text-[var(--text)] hover:bg-[var(--bg-base)]',
                  )
                }
              >
                <span className="hidden md:inline">{settingsItem.label}</span>
                <span className="md:hidden flex items-center justify-center" aria-label={settingsItem.label}>
                  <settingsItem.icon size={18} strokeWidth={2.2} />
                </span>
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
