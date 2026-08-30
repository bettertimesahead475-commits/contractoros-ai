import { Construction } from 'lucide-react'

export function PlaceholderScreen({ title, description }: { title: string; description: string }) {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <div className="eyebrow">MODULE</div>
          <h1>{title}</h1>
          <p className="muted">{description}</p>
        </div>
      </div>
      <div className="card empty-state">
        <Construction size={32} />
        <h2>Module scaffolded</h2>
        <p>This screen is wired into the application shell. The database schema and API foundation are included so this module can be expanded without rebuilding the platform.</p>
      </div>
    </div>
  )
}
