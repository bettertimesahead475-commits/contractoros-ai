import { useEffect, useState } from 'react'
import { AlertTriangle, CalendarClock, CheckCircle2, ClipboardCheck, Users, Briefcase, MessageSquare } from 'lucide-react'
import { StatCard } from './StatCard'
import { AICommandCenter } from './AICommandCenter'
import { api } from '../lib/api'
import { DashboardData } from '../lib/types'
import { dateTime } from '../lib/format'

const demo: DashboardData = {
  newLeads: 7,
  openEstimates: 4,
  openJobs: 13,
  overdueFollowups: 3,
  attention: [
    { severity: 'HIGH', title: 'New leads need contact', detail: '3 new inquiries have not been contacted.' },
    { severity: 'HIGH', title: 'Quotes need follow-up', detail: '2 quotes have been waiting more than 3 days.' },
    { severity: 'MEDIUM', title: 'Appointment confirmation', detail: '1 upcoming estimate still needs confirmation.' },
    { severity: 'MEDIUM', title: 'Scheduling review', detail: '1 job should be reviewed for a possible scheduling conflict.' },
  ],
}

export function Dashboard() {
  const [data, setData] = useState<DashboardData>(demo)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    api<DashboardData>('/api/dashboard')
      .then((result) => { if (!cancelled) setData(result) })
      .catch(() => { /* demo fallback keeps the dashboard usable before Supabase is configured */ })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="eyebrow">OPERATIONS</div>
          <h1>Good afternoon.</h1>
          <p className="muted">Here is what needs attention across the business.</p>
        </div>
        <div className="header-actions">
          <span className="live-pill"><span className="status-dot" /> {loading ? 'Refreshing' : 'Live'}</span>
        </div>
      </div>

      <AICommandCenter />

      <section className="stats-grid">
        <StatCard label="NEW LEADS" value={data.newLeads} icon={<Users size={20} />} detail="Need qualification" />
        <StatCard label="OPEN ESTIMATES" value={data.openEstimates} icon={<ClipboardCheck size={20} />} detail="In sales pipeline" />
        <StatCard label="OPEN JOBS" value={data.openJobs} icon={<Briefcase size={20} />} detail="Across active work" />
        <StatCard label="FOLLOW-UPS" value={data.overdueFollowups} icon={<CalendarClock size={20} />} detail="Overdue or due today" />
      </section>

      <section className="two-column">
        <div className="card">
          <div className="section-title">
            <div>
              <div className="eyebrow">ACTION CENTER</div>
              <h2>Needs attention</h2>
            </div>
            <AlertTriangle size={19} />
          </div>

          <div className="attention-list">
            {data.attention.map((item, index) => (
              <div className="attention-item" key={index}>
                <div className={`severity severity-${item.severity.toLowerCase()}`} />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="section-title">
            <div>
              <div className="eyebrow">QUICK ACTIONS</div>
              <h2>Office shortcuts</h2>
            </div>
          </div>
          <div className="quick-grid">
            <button><Users size={18} /> Add customer</button>
            <button><ClipboardCheck size={18} /> New lead</button>
            <button><CalendarClock size={18} /> Book estimate</button>
            <button><MessageSquare size={18} /> Draft follow-up</button>
          </div>
          <div className="demo-note">
            <CheckCircle2 size={17} />
            The dashboard works in demo mode until Supabase is configured.
          </div>
        </div>
      </section>

      <section className="card">
        <div className="section-title">
          <div>
            <div className="eyebrow">TODAY</div>
            <h2>Operating principle</h2>
          </div>
        </div>
        <div className="principle">
          <strong>Capture every lead. Organize every customer. Track every job. Follow up on every quote.</strong>
          <span>AI assists with routine work; authorized people control consequential business actions.</span>
        </div>
      </section>
    </div>
  )
}
