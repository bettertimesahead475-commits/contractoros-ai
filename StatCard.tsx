import { ReactNode } from 'react'

export function StatCard({
  label,
  value,
  icon,
  detail,
}: {
  label: string
  value: string | number
  icon: ReactNode
  detail?: string
}) {
  return (
    <div className="card stat-card">
      <div className="stat-icon">{icon}</div>
      <div>
        <div className="muted small">{label}</div>
        <div className="stat-value">{value}</div>
        {detail && <div className="muted small">{detail}</div>}
      </div>
    </div>
  )
}
