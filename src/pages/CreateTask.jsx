import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'

function CreateTask() {
  const [title, setTitle] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    const existing = JSON.parse(localStorage.getItem('tasks')) || []
    localStorage.setItem(
      'tasks',
      JSON.stringify([...existing, { title }])
    )

    navigate('/tasks')
  }

  return (
    <Layout>
      <h1>Create Task</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          data-testid="task-input"
        />

        <button type="submit">Add Task</button>
      </form>
    </Layout>
  )
}

export default CreateTask