/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react'
import Layout from '../components/Layout'

function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    role: '',
  })

  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const storedProfile = JSON.parse(localStorage.getItem('profile'))
    if (storedProfile) {
      setProfile(storedProfile)
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target

    setProfile({
      ...profile,
      [name]: value,
    })

    setSaved(false)
  }

  const handleSave = (e) => {
    e.preventDefault()
    localStorage.setItem('profile', JSON.stringify(profile))
    setSaved(true)
  }

  return (
    <Layout>
      <h1>Profile</h1>
      <p>Update your personal information.</p>

      <form onSubmit={handleSave} style={{ maxWidth: '400px' }}>
        <label>
          Name
          <input
            name="name"
            value={profile.name}
            onChange={handleChange}
            placeholder="Your name"
          />
        </label>

        <label>
          Email
          <input
            name="email"
            value={profile.email}
            onChange={handleChange}
            placeholder="you@example.com"
            type="email"
          />
        </label>

        <label>
          Role
          <input
            name="role"
            value={profile.role}
            onChange={handleChange}
            placeholder="Frontend Intern"
          />
        </label>

        <button type="submit" style={{ marginTop: '12px' }}>
          Save Profile
        </button>

        {saved && (
          <p style={{ color: 'green', marginTop: '8px' }}>
            Profile saved successfully.
          </p>
        )}
      </form>
    </Layout>
  )
}

export default Profile