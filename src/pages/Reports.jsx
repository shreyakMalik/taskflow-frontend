import Layout from '../components/Layout'

function Reports() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || []

  const total = tasks.length
  const completed = tasks.filter(t => t.completed).length
  const pending = total - completed
  const completionRate =
    total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <Layout>
      <h1>Reports</h1>
      <p>Overview of your task activity.</p>

      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <div className="card">
          <h3>Total Tasks</h3>
          <p>{total}</p>
        </div>

        <div className="card">
          <h3>Completed</h3>
          <p>{completed}</p>
        </div>

        <div className="card">
          <h3>Pending</h3>
          <p>{pending}</p>
        </div>

        <div className="card">
          <h3>Completion</h3>
          <p>{completionRate}%</p>
        </div>
      </div>
    </Layout>
  )
}

export default Reports