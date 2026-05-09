import { useState } from 'react'

function ProjectForm({ addProject }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const newProject = {
      id: Date.now(),
      title,
      description,
      category,
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    }

    addProject(newProject)

    setTitle('')
    setDescription('')
    setCategory('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Project title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <input
        type="text"
        placeholder="Project description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      />

      <button type="submit">Add Project</button>
    </form>
  )
}

export default ProjectForm