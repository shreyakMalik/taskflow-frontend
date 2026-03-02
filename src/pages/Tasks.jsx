import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

function Tasks() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem('tasks')) || []
  })

  const toggleStatus = (id) => {
    const updated = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )

    setTasks(updated)
    localStorage.setItem('tasks', JSON.stringify(updated))
  }

  const deleteTask = (id) => {
    const updated = tasks.filter((task) => task.id !== id)

    setTasks(updated)
    localStorage.setItem('tasks', JSON.stringify(updated))
  }

  return (
    <Layout>
      <h1 data-testid="tasks-heading">Tasks</h1>

      <Link to="/tasks/create">
        <button>Create Task</button>
      </Link>

      {tasks.length === 0 && <p>No tasks yet</p>}

      <ul style={{ marginTop: '20px' }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '10px',
            }}
          >
            <span
              style={{
                textDecoration: task.completed
                  ? 'line-through'
                  : 'none',
              }}
            >
              {task.title}
            </span>

            <button onClick={() => toggleStatus(task.id)}>
              {task.completed ? 'Undo' : 'Complete'}
            </button>

            <button onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </Layout>
  )
}

export default Tasks