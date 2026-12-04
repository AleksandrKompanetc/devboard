








// import { useEffect, useState } from 'react'
// import Header from '../components/Header'
// import type { StatCardData } from '../types/dashboard'
// import type { Project, ProjectFilter, ProjectSort } from '../types/project'
// import StatCard from '../components/StatCard'
// import ProjectModal from '../components/ProjectModal'
// import { useParams, Link } from 'react-router-dom'

// const stats: StatCardData[] = [
//   {
//     id: 1,
//     title: 'Active projects',
//     value: 8,
//     change: '+2',
//     description: 'compared to last month',
//   },
//   {
//     id: 2,
//     title: 'Open tasks',
//     value: 24,
//     change: '+5',
//     description: 'since last week',
//   },
//   {
//     id: 3,
//     title: 'Completed tasks',
//     value: 156,
//     change: '+18',
//     description: 'this month',
//   },
//   {
//     id: 4,
//     title: 'Team members',
//     value: 6,
//     change: '+1',
//     description: 'new member this month',
//   }
// ]

// export default function Dashboard() {
//   const [projects, setProjects] = useState<Project[]>(() => {
//     const savedProjects = localStorage.getItem('dashboard-projects')

//     if (!savedProjects) {
//       return []
//     }

//     try {
//       return JSON.parse(savedProjects) as Project[]
//     } catch {
//       return []
//     }
//   })

//   const [searchQuery, setSearchQuery] = useState('')
//   const [statusFilter, setStatusFilter] = useState<ProjectFilter>('All')
//   const [sortBy, setSortBy] = useState<ProjectSort>('newest')
//   const [currentPage, setCurrentPage] = useState(1)
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [projectToEdit, setProjectToEdit] = useState<Project | null>(null)
//   const [projectToDelete, setProjectToDelete] = useState<Project | null>(null)

//   const PROJECTS_PER_PAGE = 6
//   const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE)

//   const { id } = useParams()
//   const project = projects.find((p) => p.id === id)

//   useEffect(() => {
//     localStorage.setItem('dashboard-projects', JSON.stringify(projects))
//   }, [projects])

//   useEffect(() => {
//     setCurrentPage(1)
//   }, [searchQuery, statusFilter, sortBy])

//   useEffect(() => {
//     if (totalPages > 0 && currentPage > totalPages) {
//       setCurrentPage(totalPages)
//     }
//   }, [currentPage, totalPages])

//   function handleCreateProject(project: Project) {
//     setProjects((prevProjects) => [...prevProjects, project])
//     setIsModalOpen(false)
//   }

//   function openCreateModal() {
//     setProjectToEdit(null)
//     setIsModalOpen(true)
//   }

//   function openEditModal(project: Project) {
//     setProjectToEdit(project)
//     setIsModalOpen(true)
//   }

//   function handleUpdateProject(updatedProject: Project) {
//     setProjects((currentProjects) =>
//       currentProjects.map((project) =>
//         project.id === updatedProject.id
//           ? updatedProject
//           : project
//       )
//     )

//     setProjectToEdit(null)
//     setIsModalOpen(false)
//   }

//   function handleDeleteProject(projectId: string) {
//     setProjects((currentProjects) =>
//       currentProjects.filter((project) => project.id !== projectId)
//     )
//   }

//   function openDeleteConfirmation(project: Project) {
//     setProjectToDelete(project)
//   }

//   function confirmDeleteProject() {
//     if (!projectToDelete) {
//       return
//     }

//     handleDeleteProject(projectToDelete.id)
//     setProjectToDelete(null)
//   }

//   function cancelDeleteProject() {
//     setProjectToDelete(null)
//   }

//   const filteredProjects = projects.filter((project) => {
//     const matchesSearch = project.name
//       .toLowerCase()
//       .includes(searchQuery.trim().toLowerCase())

//     const matchesStatus = 
//       statusFilter === 'All' ||
//       project.status === statusFilter

//     return matchesSearch && matchesStatus
//   })

//   const sortedProjects = [...filteredProjects].sort((a, b) => {
//     switch (sortBy) {
//       case 'newest':
//         return (
//           new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
//         )
      
//       case 'oldest':
//         return (
//           new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
//         )
      
//       case 'name-asc':
//         return a.name.localeCompare(b.name)

//       case 'name-desc':
//         return b.name.localeCompare(a.name)

//       case 'due-date':
//         if (!a.dueDate && !b.dueDate) return 0
//         if (!a.dueDate) return 1
//         if (!b.dueDate) return -1
//         return a.dueDate.localeCompare(b.dueDate)

//       default:
//         return 0
//     }
//   })

//   const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE
//   const endIndex = startIndex + PROJECTS_PER_PAGE
//   const paginatedProjects = sortedProjects.slice(startIndex, endIndex)

//   return (
//     <main className='dashboard'>
//       <Header onNewProject={openCreateModal} />

//       <section className='dashboard__stats'>
//         {stats.map((stat) => (
//           <StatCard key={stat.id} stat={stat} />
//         ))}
//       </section>

//       <section className='dashboard__section'>
//         <div className='dashboard__section-heading'>
//           <div>
//             <h2>Recent projects</h2>
//             <p>Keep track of your latest work</p>
//           </div>

//           <button
//             className='dashboard__view-button'
//             onClick={openCreateModal}
//           >
//             + New project
//           </button>
//         </div>

//         <div className='projects-toolbar'>
//           <div className='projects-search'>
//             <span className='projects-search__icon'>⌕</span>

//             <input
//               type='text'
//               className='projects-search__input'
//               placeholder='Search projects...'
//               value={searchQuery}
//               onChange={(event) => setSearchQuery(event.target.value)}
//               aria-label='Search projects by name'
//             />

//             {searchQuery && (
//               <button
//                 type='button'
//                 className='projects-search__clear'
//                 onClick={() => setSearchQuery('')}
//                 aria-label='Clear search'
//               >
//                 ×
//               </button>
//             )}
//           </div>

//           <div className='projects-filters'>
//             {(['All', 'Planning', 'In Progress', 'Completed'] as ProjectFilter[]).map(
//               (filter) => (
//                 <button
//                   key={filter}
//                   type='button'
//                   className={`projects-filter__button ${
//                     statusFilter === filter
//                     ? 'projects-filter__button--active'
//                     : ''
//                   }`}
//                   onClick={() => setStatusFilter(filter)}
//                 >
//                   {filter}
//                 </button>
//               )
//             )}
//           </div>

//           <div className='projects-sorting'>
//             <label
//               htmlFor='projects-sort-select'
//               className='projects-sort-label'
//             >
//               Sort by:
//             </label>

//             <select
//               id='projects-sort-select'
//               className='projects-sort-select'
//               value={sortBy}
//               onChange={(event) => setSortBy(event.target.value as ProjectSort)}
//             >
//               <option value='newest'>Newest first</option>
//               <option value='oldest'>Oldest first</option>
//               <option value='name-asc'>Name A-Z</option>
//               <option value='name-desc'>Name Z-A</option>
//               <option value='due-date'>Nearest due date</option>
//             </select>
//           </div>
//         </div>

//         {paginatedProjects.length === 0 ? (
//           <div className='dashboard-empty__state'>
//             <div className='dashboard-empty__icon'>▦</div>
//             <h3>No projects found</h3>
//             <p>
//               Try another search term or clear the search field.
//             </p>

//             <button
//               type="button"
//               className="dashboard__view-button"
//               onClick={() => setSearchQuery('')}
//             >
//               Clear search
//             </button>
//           </div>
//         ) : (
//           <div className='projects-grid'>
//             {paginatedProjects.map((project) => (
//               <article
//                 className='project-card'
//                 key={project.id}
//               >
//                 <div className='project-card__top'>
//                   <span className='project-card__icon'>▦</span>
//                   <span className='project-card__status'>
//                     {project.status}
//                   </span>
//                 </div>

//                 <Link 
//                   to={`/projects/${project.id}`}
//                   className='project-card__name'>
//                   {project.name}
//                 </Link>

//                 <p className='project-card__description'>
//                   {project.description || 'No description provided.'}
//                 </p>

//                 <div className='project-card__footer'>
//                   <span>
//                     Created{' '}
//                     {new Date(project.createdAt).toLocaleDateString()}
//                   </span>

//                   {project.dueDate && (
//                     <span>Due{project.dueDate}</span>
//                   )}

//                   <button
//                     type='button'
//                     className='project-card__edit-button'
//                     onClick={() => openEditModal(project)}
//                   >
//                     Edit
//                   </button>

//                   <button
//                     type='button'
//                     className='project-card__delete-button'
//                     onClick={() => openDeleteConfirmation(project)}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </article>
//             ))}
//           </div>
//         )}
//       </section>

//       {totalPages > 1 && (
//         <div className='pagination'>
//           <button
//             type='button'
//             className='pagination-button'
//             disabled={currentPage === 1}
//             onClick={() => setCurrentPage((prev) => prev - 1)}
//           >
//             Previous
//           </button>

//           <div className='pagination-pages'>
//             {Array.from({ length: totalPages }, (_, index) => index + 1).map(
//               (page) => (
//                 <button
//                   key={page}
//                   type='button'
//                   className={`pagination-page ${
//                     currentPage === page
//                       ? 'pagination-page-active'
//                       : ''
//                   }`}
//                   onClick={() => setCurrentPage(page)}
//                 >
//                   {page}
//                 </button>
//               )
//             )}
//           </div>

//           <button
//             type='button'
//             className='pagination-button'
//             disabled={currentPage === totalPages}
//             onClick={() => setCurrentPage((prev) => prev + 1)}
//           >
//             Next
//           </button>
//         </div>
//       )}

//       {isModalOpen && (
//         <ProjectModal
//           key={projectToEdit?.id ?? 'new-project'}
//           onClose={() => {
//             setIsModalOpen(false)
//             setProjectToEdit(null)
//           }}
//           onCreate={handleCreateProject}
//           project={projectToEdit ?? undefined}
//           onUpdate={handleUpdateProject}
//         />
//       )}

//       {projectToDelete && (
//         <div
//           className='delete-modal-overlay'
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) {
//               cancelDeleteProject()
//             }
//           }}
//         >
//           <section
//             className='delete-modal'
//             role='alertdialog'
//             aria-modal='true'
//             aria-labelledby='delete-modal-title'
//             aria-describedby='delete-modal-description'
//           >
//             {/* <div className='delete-modal-icon'>
//               !
//             </div> */}

//             <h2 id='delete-modal-title'>
//               Delete Project?
//             </h2>

//             <p id='delete-modal-description'>
//               Are you sure you want to delete{' '}
//               <strong>{projectToDelete.name}</strong>?
//               This action cannot be undone.
//             </p>

//             <div className='delete-modal__actions'>
//               <button
//                 type='button'
//                 className='delete-modal__cancel'
//                 onClick={cancelDeleteProject}
//               >
//                 Cancel
//               </button>

//               <button
//                 type='button'
//                 className='delete-modal__confirm'
//                 onClick={confirmDeleteProject}
//               >
//                 Delete project
//               </button>
//             </div>
//           </section>
//         </div>
//       )}
//     </main>
//   )
// }