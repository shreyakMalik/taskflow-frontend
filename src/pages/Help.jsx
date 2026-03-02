import Layout from '../components/Layout'

function Help() {
  return (
    <Layout>
      <h1>Help</h1>
      <p>Find answers to common questions below.</p>

      <div className="help-container">
        <div className="help-item">
          <h3>How do I create a task?</h3>
          <p>
            Go to the Tasks page and click on “Create Task”. Enter a task title
            and submit the form.
          </p>
        </div>

        <div className="help-item">
          <h3>How can I mark a task as completed?</h3>
          <p>
            On the Tasks page, click the “Complete” button next to a task.
            You can undo it anytime.
          </p>
        </div>

        <div className="help-item">
          <h3>Where is my data stored?</h3>
          <p>
            This application stores data locally in your browser using
            localStorage.
          </p>
        </div>

        <div className="help-item">
          <h3>Can I edit my profile?</h3>
          <p>
            Yes. Visit the Profile page to update your name, email, and role.
          </p>
        </div>

        <div className="help-item">
          <h3>Who should I contact for support?</h3>
          <p>
            This is a demo frontend project. For real-world support,
            please contact the product team.
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default Help