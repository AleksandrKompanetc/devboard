import DashboardHeader from './components/DashboardHeader'
import ProjectsSection from './components/ProjectsSection'
import Sidebar from './components/Sidebar'
import StatsGrid from './components/StatsGrid'
import { projects, stats } from './data/dashboard'

function App() {
	return (
		<div className="app-layout">
			<Sidebar />
			<main className="app-layout__content" id="overview">
				<div className="dashboard">
					<DashboardHeader />
					<StatsGrid stats={stats} />
					<ProjectsSection projects={projects} />
				</div>
			</main>
		</div>
	)
}

export default App
