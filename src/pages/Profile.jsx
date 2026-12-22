
import { useEffect, useState } from 'react'
import API from '../services/api'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

function Profile() {
  const [user, setUser] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    phone: ''
  })

  useEffect(() => {
    async function getProfile() {
      try {
        const token = localStorage.getItem('token')

        const response = await API.get('/api/profile', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const userData = response.data.user

        setUser(userData)

        setFormData({
          name: userData.name || '',
          email: userData.email || '',
          age: userData.age || '',
          phone: userData.phone || ''
        })
      } catch (error) {
        setMessage('Unable to load profile.')
      }
    }

    getProfile()
  }, [])

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  function handleCancel() {
    setFormData({
      name: user.name || '',
      email: user.email || '',
      age: user.age || '',
      phone: user.phone || ''
    })

    setIsEditing(false)
    setMessage('')
  }

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      const token = localStorage.getItem('token')

      const updatedData = {
        ...formData,
        age: formData.age === '' ? undefined : Number(formData.age)
      }

      await API.put(`/api/users/${user._id}`, updatedData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setUser({ ...user, ...updatedData })
      setIsEditing(false)
      setMessage('Profile updated successfully!')
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to update profile.'
      )
    }
  }

  async function handleImageUpload(e) {
    const file = e.target.files[0]

    if (!file) return

    const imageData = new FormData()
    imageData.append('image', file)

    try {
      const token = localStorage.getItem('token')

      const response = await API.put(
        `/api/profile-image/${user._id}`,
        imageData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setUser({
        ...user,
        profileImage: response.data.imageUrl
      })

      setMessage('Profile picture updated successfully!')
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to upload profile picture.'
      )
    }

    e.target.value = ''
  }

  const imageUrl = user?.profileImage
    ? user.profileImage.startsWith('http')
      ? user.profileImage
      : `http://localhost:3000/uploads/${user.profileImage}`
    : null

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-content">
        <Topbar user={user} />

        <div className="profile-heading">
          <h1>My Profile</h1>
          <p>Manage your personal information and profile picture.</p>
        </div>

        {message && (
          <div className="profile-message">
            {message}
          </div>
        )}

        {user ? (
          <div className="profile-card">

            <div className="profile-header">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Profile"
                  className="profile-image"
                />
              ) : (
                <div className="profile-placeholder">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}

              <div className="profile-header-info">
                <h2>{user.name}</h2>
                <p>{user.email}</p>

                <label className="upload-button">
                  Change Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    hidden
                  />
                </label>
              </div>
            </div>

            <div className="profile-divider"></div>

            <div className="profile-section-heading">
              <h3>Personal Information</h3>

              {!isEditing && (
                <button
                  className="profile-edit-button"
                  onClick={() => {
                    setMessage('')
                    setIsEditing(true)
                  }}
                >
                  Edit Profile
                </button>
              )}
            </div>

            {isEditing ? (
              <form className="profile-form" onSubmit={handleSubmit}>

                <div className="profile-form-grid">
                  <div>
                    <label>Full Name</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label>Email Address</label>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label>Age</label>
                    <input
                      name="age"
                      type="number"
                      min="1"
                      value={formData.age}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label>Phone Number</label>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="profile-form-buttons">
                  <button type="submit" className="profile-save-button">
                    Save Changes
                  </button>

                  <button
                    type="button"
                    className="profile-cancel-button"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-info-grid">
                <div className="profile-info-item">
                  <span>Full Name</span>
                  <strong>{user.name || 'Not provided'}</strong>
                </div>

                <div className="profile-info-item">
                  <span>Email Address</span>
                  <strong>{user.email || 'Not provided'}</strong>
                </div>

                <div className="profile-info-item">
                  <span>Age</span>
                  <strong>{user.age || 'Not provided'}</strong>
                </div>

                <div className="profile-info-item">
                  <span>Phone Number</span>
                  <strong>{user.phone || 'Not provided'}</strong>
                </div>
              </div>
            )}

          </div>
        ) : (
          !message && <p>Loading profile...</p>
        )}
      </main>
    </div>
  )
}

export default Profile
