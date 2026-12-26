import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: number
  icon: LucideIcon
  variant: 'purple' | 'green' | 'orange'
}

function StatCard({
  title,
  value,
  icon: Icon,
  variant
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${variant}`}>
        <Icon size={30} />
      </div>

      <div className="stat-info">
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
    </div>
  )
}

export default StatCard