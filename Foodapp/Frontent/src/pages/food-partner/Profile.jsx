import React, { useState, useEffect, useRef } from 'react'
import '../../styles/profile.css'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Profile = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const fileInputRef = useRef(null) // ✅ reference for hidden file input

  useEffect(() => {
    fetchProfile()
  }, [id])

  const fetchProfile = async () => {
    setLoading(true)
    try {
      const res = await axios.get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
      setProfile(res.data.foodPartner || null)
    } catch (err) {
      console.error("Error fetching food partner profile:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleAvatarClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click() // ✅ open file dialog
    }
  }

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const formData = new FormData()
    formData.append("avatar", file)

    try {
      const res = await axios.post(
        `http://localhost:3000/api/food-partner/${id}/avatar`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" }, withCredentials: true }
      )
      setProfile(prev => ({ ...prev, avatarUrl: res.data.avatarUrl })) // ✅ update immediately
    } catch (err) {
      console.error("Error uploading avatar:", err)
    }
  }

  const handleVideoClick = (item) => {
    navigate('/', { state: { autoplayVideo: { url: item.video, id: item._id, name: item.name } } })
  }

  const onTileKey = (e, item) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleVideoClick(item)
    }
  }

  return (
    <div className="fp-profile-page">
      <div className="profile-card" role="region" aria-label="Food partner profile">

        {/* Top section with avatar + name + address */}
        <div className="card-top">
          <div className="avatar" onClick={handleAvatarClick} style={{ cursor: "pointer" }}>
            {profile?.avatarUrl ? (
              <img src={profile.avatarUrl} alt={`${profile?.name || 'Partner'} profile`} />
            ) : (
              <div className="avatar-fallback">
                <span role="img" aria-label="default avatar">🍴</span>
              </div>
            )}
          </div>

          {/* ✅ Hidden file input */}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleAvatarChange}
          />

          <div className="info">
            <div className="name-box" title={profile?.name || 'Business name'}>
              {loading ? '...' : (profile?.name || 'Business name')}
            </div>
            <div className="address-box" title={profile?.address || 'Address'}>
              {loading ? '...' : (profile?.address || 'Address')}
            </div>
            <div className="phone-box" title={profile?.phone || 'Phone number'}>
              {loading ? '...' : (profile?.phone || 'Phone number')}
            </div>
          </div>
        </div>

        <div className="divider" />

        {/* Media grid */}
        <div className="media-grid" aria-live="polite">
          {profile?.foodItems?.length ? (
            profile.foodItems.map((item, i) => (
              <div
                key={item._id || i}
                className="media-tile"
                role="button"
                tabIndex={0}
                onClick={() => handleVideoClick(item)}
                onKeyDown={(e) => onTileKey(e, item)}
                aria-label={`Play ${item.name || 'video'}`}
                title={item.name || 'video'}
              >
                <video
                  src={item.video}
                  poster={item.thumbnail || ''}
                  className="media-thumb"
                  muted
                  preload="metadata"
                  controls={false}
                />
                
                <div className="play-overlay" aria-hidden="true">
                  <div className="play-icon" />
                </div>

                <div className="video-info">
                  <p className="video-title">{item.name}</p>
                  {item.description && <p className="video-desc">{item.description}</p>}
                </div>
              </div>
            ))
          ) : (
            <p className="no-videos">{loading ? "Loading videos..." : "No videos uploaded"}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile
