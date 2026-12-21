import type { StatItem } from '../types/dashboard'
import StatCard from './StatCard'

interface StatsGridProps {
  stats: StatItem[]
}

function StatsGrid({ stats }: StatsGridProps) {
  return (
    <section className="dashboard__stats" aria-label="Статистика проектов">
      {stats.map((stat) => <StatCard key={stat.id} stat={stat} />)}
    </section>
  )
}

export default StatsGrid