import type { Project } from '../types/dashboard'
import ProjectCard from './ProjectCard'

interface ProjectsSectionProps {
  projects: Project[]
}

function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section className="dashboard__section" id="projects" aria-labelledby="projects-title">
      <div className="dashboard__section-heading">
        <div>
          <h2 id="projects-title">Мои проекты</h2>
          <p>Ваши последние идеи и текущие задачи</p>
        </div>
        <a className="dashboard__view-button" href="#overview">
          {projects.length} проектов
        </a>
      </div>
      <div className="projects-grid">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}

export default ProjectsSection