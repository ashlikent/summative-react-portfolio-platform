// React hook for state management
import { useState } from 'react'

// Main stylesheet
import './styles/App.css'

// Component imports
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'

// Starter project data
import initialProjects from './data/projects'

function App() {
  // State for all projects
  const [projects, setProjects] = useState(initialProjects)

  // State for search input
  const [searchTerm, setSearchTerm] = useState('')

  // Filter projects based on search term
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Add a new project to state
  function addProject(newProject) {
    setProjects([...projects, newProject])
  }

  return (
    <div className="app-container">
      <Header />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <ProjectForm addProject={addProject} />

      <ProjectList projects={filteredProjects} />
    </div>
  )
}

export default App

