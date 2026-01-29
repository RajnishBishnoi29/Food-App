import React, { useEffect, useState } from 'react'
import '../../styles/home.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const UserProfile = () => {
  const [user, setUser] = useState(null) // store name + email
  const navigate = useNavigate()

  const fetchCurrentUser = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/auth/me', { withCredentials: true })
      if (res.data && res.data.email) setUser({ fullName: res.data.fullName, email: res.data.email })
      else setUser(null)
    } catch (err) {
      setUser(null)
    }
  }

  useEffect(() => {
    fetchCurrentUser()
  }, [])

  const logout = async () => {
    try {
      await axios.post('http://localhost:3000/api/auth/user/logout', {}, { withCredentials: true })
      toast.info('Logged out')
      setUser(null)
      // navigate to login page and pass user info
      navigate('/login', { state: { fullName: user?.fullName, email: user?.email } })
    } catch (err) {
      console.error("Logout failed:", err)
      toast.error('Logout failed')
    }
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h2>Profile</h2>
        <p className="profile-email">
          {user ? `Logged in as: ${user.fullName} (${user.email})` : 'Not logged in'}
        </p>

        <div className="profile-actions">
          {user ? (
            <button className="btn-logout" onClick={logout}>Logout</button>
          ) : (
            <button className="btn-login" onClick={() => navigate('/login')}>Login</button>
          )}
          <button className="btn-back" onClick={() => navigate('/home')}>Back</button>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
