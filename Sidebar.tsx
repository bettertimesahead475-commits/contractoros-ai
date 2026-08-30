import {
  BarChart3,
  CalendarDays,
  ClipboardList,
  FileText,
  Home,
  Inbox,
  Settings,
  Users,
  BriefcaseBusiness,
} from 'lucide-react'

export type Screen = 'dashboard' | 'leads' | 'customers' | 'jobs' | 'calendar' | 'communications' | 'documents' | 'settings'

export function Sidebar({ screen, onNavigate }: { screen: Screen; onNavigate: (s: Screen) => void }) {
  const items: Array<[Screen, string, React.ReactNode]> = [
    ['dashboard', 'Dashboard', <Home size={17} />],
    ['leads', 'Leads', <BarChart3 size={17} />],
    ['customers', 'Customers', <Users size={17} />],
    ['jobs', 'Jobs', <BriefcaseBusiness size={17} />],
    ['calendar', 'Calendar', <CalendarDays size={17} />],
    ['communications', 'Communications', <Inbox size={17} />],
    ['documents', 'Documents', <FileText size={17} />],
    ['settings', 'Settings', <Settings size={17} />],
  ]

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">C</div>
        <div>
          <strong>ContractorOS</strong>
          <span>AI Office Manager</span>
        </div>
      </div>

      <nav>
        {items.map(([id, label, icon]) => (
          <button
            key={id}
            className={`nav-item ${screen === id ? 'active' : ''}`}
            onClick={() => onNavigate(id)}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="mini-label">SYSTEM STATUS</div>
        <div className="status-row"><span className="status-dot" /> Operational</div>
      </div>
    </aside>
  )
}
