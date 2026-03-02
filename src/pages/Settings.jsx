/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react'
import Layout from '../components/Layout'

function Settings() {
  const [settings, setSettings] = useState({
    darkMode: false,
    emailNotifications: false,
  })

  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const storedSettings = JSON.parse(localStorage.getItem('settings'))
    if (storedSettings) {
      setSettings(storedSettings)
    }
  }, [])

  const handleToggle = (e) => {
    const { name, checked } = e.target

    setSettings((prev) => ({
      ...prev,
      [name]: checked,
    }))

    setSaved(false)
  }

  const handleSave = () => {
    localStorage.setItem('settings', JSON.stringify(settings))
    setSaved(true)
  }

  return (
    <Layout>
      <h1>Settings</h1>
      <p>Manage your application preferences.</p>

      <div className="settings-container">
        <div className="settings-item">
          <label>
            <input
              type="checkbox"
              name="darkMode"
              checked={settings.darkMode}
              onChange={handleToggle}
            />
            Enable dark mode
          </label>
        </div>

        <div className="settings-item">
          <label>
            <input
              type="checkbox"
              name="emailNotifications"
              checked={settings.emailNotifications}
              onChange={handleToggle}
            />
            Email notifications
          </label>
        </div>

        <button className="settings-save-btn" onClick={handleSave}>
          Save Settings
        </button>

        {saved && (
          <p className="settings-saved">
            Settings saved successfully.
          </p>
        )}
      </div>
    </Layout>
  )
}

export default Settings