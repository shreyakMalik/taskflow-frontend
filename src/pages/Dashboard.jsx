import Layout from '../components/Layout'

function Dashboard() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || []

  const totalTasks = tasks.length
  const completedTasks = tasks.filter(t => t.completed).length
  const pendingTasks = totalTasks - completedTasks

  return (
    <Layout>
      <h1 data-testid="dashboard-heading">Dashboard</h1>

      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <div className="card">
          <h3>Total Tasks</h3>
          <p>{totalTasks}</p>
        </div>

        <div className="card">
          <h3>Completed</h3>
          <p>{completedTasks}</p>
        </div>

        <div className="card">
          <h3>Pending</h3>
          <p>{pendingTasks}</p>
        </div>
      </div>
    </Layout>
  )
}

export default Dashboard