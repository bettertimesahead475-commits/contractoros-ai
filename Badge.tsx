export function Badge({ children, tone = 'default' }: { children: React.ReactNode; tone?: 'default' | 'good' | 'warn' | 'danger' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}
