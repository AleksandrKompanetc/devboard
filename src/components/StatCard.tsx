import type { StatItem } from '../types/dashboard'

interface StatCardProps {
  stat: StatItem
}

function StatCard({ stat }: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-card__top">
        <span className="stat-card__title">{stat.title}</span>
        <span className="stat-card__icon" aria-hidden="true">{stat.icon}</span>
      </div>
      <p className="stat-card__value">{stat.value}</p>
      <div className="stat-card__bottom">
        <span className="stat-card__change">{stat.change}</span>
        <span className="stat-card__description">{stat.description}</span>
      </div>
    </article>
  )
}

export default StatCard