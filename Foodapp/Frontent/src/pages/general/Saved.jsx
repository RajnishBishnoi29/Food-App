import React, { useEffect, useRef, useState } from 'react'
import '../../styles/home.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate, useLocation } from 'react-router-dom'
import Reel from '../../components/Reel'

const Saved = () => {
  const containerRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation() // For active button highlight

  const [reels, setReels] = useState([])

  // Intersection Observer for autoplay
  useEffect(() => {
    if (!reels.length) return
    const videos = Array.from(document.querySelectorAll('.reel video'))
    const options = { root: containerRef.current, threshold: 0.75 }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const videoEl = entry.target
        if (entry.isIntersecting) {
          videoEl.play().catch(() => {})
        } else {
          videoEl.pause()
          videoEl.currentTime = 0
        }
      })
    }, options)

    videos.forEach(v => observer.observe(v))
    return () => observer.disconnect()
  }, [reels])

  // Fetch saved reels
  const fetchSaved = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/food/saved', {
        withCredentials: true
      })

      setReels(res.data.foodItems || [])
    } catch (err) {
      console.error("Failed to fetch saved reels:", err)
      toast.error("Failed to fetch saved reels.")
    }
  }

  useEffect(() => {
    fetchSaved()
  }, [])

  // Toggle Like
  const toggleLike = async (foodId) => {
    try {
      const res = await axios.post(
        'http://localhost:3000/api/food/like',
        { foodId },
        { withCredentials: true }
      )

      setReels(prev =>
        prev.map(r =>
          r._id === foodId
            ? { ...r, isLiked: res.data.isLiked, likeCount: res.data.likeCount }
            : r
        )
      )
    } catch (err) {
      console.error(err)
      toast.error("Failed to like/unlike")
    }
  }

  // Toggle Save
  const toggleSave = async (foodId) => {
    try {
      const res = await axios.post(
        'http://localhost:3000/api/food/save',
        { foodId },
        { withCredentials: true }
      )

      setReels(prev =>
        prev.map(r =>
          r._id === foodId ? { ...r, isSaved: res.data.isSaved } : r
        )
      )

      toast.info(res.data.isSaved ? 'Saved reel' : 'Removed from saved')
    } catch (err) {
      console.error(err)
      toast.error("Failed to save/unsave")
    }
  }

  return (
    <div className="reel-container" ref={containerRef}>
      {reels.length > 0 ? (
        reels.map(r => (
          <Reel
            key={r._id}
            r={r}
            onLike={toggleLike}
            onSave={toggleSave}
            navigate={navigate}
          />
        ))
      ) : (
        <p className="no-reels">No saved reels.</p>
      )}

      {/* Bottom nav */}
      <div className="bottom-nav">
        <button
          onClick={() => navigate('/home')}
          className={location.pathname === '/' ? 'active' : ''}
        >
          <div>🏠</div>
          <div className="nav-label">Home</div>
        </button>

        <button
          onClick={() => navigate('/saved')}
          className={location.pathname === '/saved' ? 'active' : ''}
        >
          <div>
            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 24 24"
                 fill="currentColor"
                 width="20" height="20">
              <path d="M7 19V13H17V19H19V7.82843L16.1716 5H5V19H7ZM4 3H17L21 7V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3 3 4 3ZM9 15V19H15V15H9Z"/>
            </svg>
          </div>
          <div className="nav-label">Saved</div>
        </button>

        <button
          onClick={() => navigate('/user/profile')}
          className={location.pathname === '/user/profile' ? 'active' : ''}
        >
          <div>
            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 24 24"
                 fill="currentColor"
                 width="20" height="20">
              <path d="M12 12c2.7 0 4.88-2.18 4.88-4.88C16.88 4.42 14.7 2.24 12 2.24S7.12 4.42 7.12 7.12C7.12 9.82 9.3 12 12 12zm0 2.24c-3.24 0-9.76 1.62-9.76 4.86V22h19.52v-2.9c0-3.24-6.52-4.86-9.76-4.86z"/>
            </svg>
          </div>
          <div className="nav-label">Profile</div>
        </button>
      </div>
    </div>
  )
}

export default Saved
