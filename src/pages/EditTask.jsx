import { useParams } from 'react-router-dom'
import Layout from '../components/Layout'

function EditTask() {
  const { id } = useParams()

  return (
    <Layout>
      <h1>Edit Task</h1>
      <p>Editing task ID: {id}</p>
    </Layout>
  )
}

export default EditTask