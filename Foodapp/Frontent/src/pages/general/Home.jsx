import React, { useEffect, useRef, useState } from 'react'
import '../../styles/home.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import Reel from '../../components/Reel'

const Home = () => {
  const containerRef = useRef(null)
  const navigate = useNavigate()

  const [reels, setReels] = useState([])
  const [currentReelId, setCurrentReelId] = useState(null)

  // Auto play/pause video in view
  useEffect(() => {
    if (!reels.length) return
    const videos = Array.from(document.querySelectorAll('.reel video'))
    const options = { root: containerRef.current, threshold: 0.75 }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const videoEl = entry.target
        const id = videoEl.dataset.reelId
        if (entry.isIntersecting) {
          videoEl.play().catch(() => {})
          if (id) setCurrentReelId(id)
        } else {
          videoEl.pause()
          videoEl.currentTime = 0
        }
      })
    }, options)

    videos.forEach(v => observer.observe(v))
    return () => observer.disconnect()
  }, [reels])

  // Fetch reels with backend like/save info
  const fetchReels = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/food', { withCredentials: true })
      const foodArray = res.data.foodItems.map(f => ({
        ...f,
        likeCount: f.likeCount ?? 0,
        isLiked: f.isLiked ?? false,
        isSaved: f.isSaved ?? false
      }))
      setReels(foodArray)
    } catch (err) {
      console.error("Failed to fetch reels:", err)
      toast.error("Failed to fetch food reels from database.")
    }
  }

  useEffect(() => {
    fetchReels()
  }, [])

  // Toggle like via backend
  const toggleLike = async (foodId) => {
    try {
      await axios.post('http://localhost:3000/api/food/like', { foodId }, { withCredentials: true })
      const updatedReels = reels.map(r => {
        if (r._id === foodId) {
          const isLiked = !r.isLiked
          const likeCount = isLiked ? r.likeCount + 1 : r.likeCount - 1
          return { ...r, isLiked, likeCount }
        }
        return r
      })
      setReels(updatedReels)
    } catch (err) {
      console.error("Error liking/unliking food:", err)
      toast.error("Failed to like/unlike")
    }
  }

  // Toggle save via backend
  const toggleSave = async (foodId) => {
    try {
      await axios.post('http://localhost:3000/api/food/save', { foodId }, { withCredentials: true })
      const updatedReels = reels.map(r => {
        if (r._id === foodId) {
          return { ...r, isSaved: !r.isSaved }
        }
        return r
      })
      setReels(updatedReels)
      const reel = updatedReels.find(r => r._id === foodId)
      toast.info(reel.isSaved ? 'Saved reel' : 'Removed from saved')
    } catch (err) {
      console.error("Error saving/unsaving food:", err)
      toast.error("Failed to save/unsave")
    }
  }

  return (
    <div className="reel-container" ref={containerRef}>
      {reels.map(r => (
        <Reel
          key={r._id}
          r={r}
          onLike={toggleLike}
          onSave={toggleSave}
          navigate={navigate}
        />
      ))}

      {!reels.length && <p className="no-reels">No reels found.</p>}

      {/* Bottom nav */}
      <div className="bottom-nav">
        <button onClick={() => { navigate('/home'); }}>
          <div>🏠</div>
          <div className="nav-label">Home</div>
        </button>

        <button onClick={() => { navigate('/saved'); }}>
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

        <button onClick={() => navigate('/user/profile')}>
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

export default Home
