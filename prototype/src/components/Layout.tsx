import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Eye, Lightbulb, Bot, Kanban,
  Users, ShieldCheck, BarChart2, Calendar, Settings, Zap
} from 'lucide-react'

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Command Center' },
  { path: '/visibility', icon: Eye, label: 'AI Visibility' },
  { path: '/opportunities', icon: Lightbulb, label: 'Opportunities' },
  { path: '/agent-studio', icon: Bot, label: 'Agent Studio' },
  { path: '/workflows', icon: Kanban, label: 'Content Workflows', badge: 2 },
  { path: '/experts', icon: Users, label: 'Expert Network' },
  { path: '/governance', icon: ShieldCheck, label: 'Governance', badge: 3 },
  { path: '/performance', icon: BarChart2, label: 'Performance' },
  { path: '/sprint', icon: Calendar, label: 'Sprint Planner' },
  { path: '/settings', icon: Settings, label: 'Settings' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 flex flex-col bg-[#1E293B] overflow-y-auto">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 py-5 border-b border-slate-700">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <div>
            <div className="text-white text-sm font-semibold leading-tight">GrowthOS</div>
            <div className="text-slate-400 text-xs">GrowthCo Team</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-3 space-y-0.5">
          {navItems.map(({ path, icon: Icon, label, badge }) => {
            const isActive = path === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(path)
            return (
              <NavLink
                key={path}
                to={path}
                className={isActive ? 'nav-item-active' : 'nav-item'}
              >
                <Icon size={16} />
                <span className="flex-1">{label}</span>
                {badge && (
                  <span className="bg-red-500 text-white text-xs font-semibold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                    {badge}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* User */}
        <div className="px-3 py-4 border-t border-slate-700">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold">
              PN
            </div>
            <div>
              <div className="text-white text-xs font-medium">Priya Nair</div>
              <div className="text-slate-400 text-xs">Head of Content</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
