import { Link } from 'react-router-dom'
import { useState } from 'react'
import Layout from '../components/Layout'

function Tasks() {
  const [tasks] = useState(() => {
    return JSON.parse(localStorage.getItem('tasks')) || []
  })

  return (
    <Layout>
      <h1 data-testid="tasks-heading">Tasks</h1>

      <Link to="/tasks/create">
        <button>Create Task</button>
      </Link>

      <ul data-testid="task-list">
        {tasks.length === 0 && <p>No tasks yet</p>}

        {tasks.map((task, index) => (
          <li key={index}>{task.title}</li>
        ))}
      </ul>
    </Layout>
  )
}

export default Tasks