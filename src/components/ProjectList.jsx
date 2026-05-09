import ProjectCard from './ProjectCard'

function ProjectList({ projects }) {
  if (projects.length === 0) {
    return <h2>No projects found.</h2>
  }

  return (
    <section>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </section>
  )
}

export default ProjectList