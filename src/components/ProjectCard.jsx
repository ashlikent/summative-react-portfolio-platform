function ProjectCard({ project }) {
  return (
    <div>
      <img
        src={project.image}
        alt={project.title}
        width="300"
      />

      <h2>{project.title}</h2>

      <p>{project.description}</p>

      <span>{project.category}</span>
    </div>
  )
}

export default ProjectCard