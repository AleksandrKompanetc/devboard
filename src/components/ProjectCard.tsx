import type { Project } from '../types/dashboard'

interface ProjectCardProps {
  project: Project
}

const statusLabels = {
  planning: 'Запланирован',
  'in-progress': 'В работе',
  completed: 'Завершён',
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card__top">
        <span className="project-card__icon" aria-hidden="true">{project.icon}</span>
        <span className={`project-status project-status--${project.status}`}>
          {statusLabels[project.status]}
        </span>
      </div>
      <h3 className="project-card__name">{project.name}</h3>
      <p className="project-card__description">{project.description}</p>
      <div className="project-card__footer">
        <span>{project.updatedAt}</span>
        <span>{project.tasks} задач</span>
      </div>
    </article>
  )
}

export default ProjectCard