import { useParams } from 'react-router-dom'
import Layout from '../components/Layout'

function TaskDetails() {
  const { id } = useParams()

  return (
    <Layout>
      <h1>Task Details</h1>
      <p>Viewing details for task ID: {id}</p>
    </Layout>
  )
}

export default TaskDetails