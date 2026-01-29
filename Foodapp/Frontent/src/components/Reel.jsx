import React, { useState } from 'react'
import CommentDrawer from '../pages/general/CommentDrawer'  // <-- import the drawer

const Reel = ({ r, onLike, onSave, navigate }) => {
  const [showComments, setShowComments] = useState(false)

  return (
    <div className="reel" key={r._id}>
      <video
        data-reel-id={r._id}
        src={r.video}
        muted
        playsInline
        loop
        preload="auto"
        className="reel-video"
        onError={(e) => console.error("Video load error:", r.video, e)}
      />

      {/* Right side actions */}
      <div className="reel-actions">
        <div className="action">
          <button
            className={`icon-btn ${r.isLiked ? 'liked' : ''}`}
            onClick={() => onLike(r._id)}
            title="Like"
          >
            {r.isLiked ? '♥' : '♡'}
          </button>
          <div className="icon-label">{r.likeCount}</div>
        </div>

        <div className="action">
          <button
            className={`icon-btn ${r.isSaved ? 'saved' : ''}`}
            onClick={() => onSave(r._id)}
            title={r.isSaved ? 'Unsave' : 'Save'}
          >
            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 24 24"
                 fill="currentColor"
                 width="24" height="24">
              <path d="M7 19V13H17V19H19V7.82843L16.1716 5H5V19H7ZM4 3H17L21 7V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3 3 4 3ZM9 15V19H15V15H9Z"/>
            </svg>
          </button>
          <div className="icon-label">{r.isSaved ? 'Saved' : 'Save'}</div>
        </div>

        <div className="action">
          <button
            className="icon-btn"
            onClick={() => setShowComments(true)}   // <-- open drawer
            title="Comments"
          >
            💬
          </button>
          <div className="icon-label">Comments</div>
        </div>
      </div>

      {/* Footer section above bottom nav */}
      <div className="reel-footer">
        <div className="desc">{r.description ?? r.name}</div>
        <button
          className="visit-btn"
          onClick={() => navigate(`/food-partner/${r.foodPartner._id ?? r.foodPartner}`)}
        >
          Visit Store
        </button>
      </div>

      {/* Comment Drawer */}
      {showComments && (
        <CommentDrawer
          reel={r}
          onClose={() => setShowComments(false)}   // <-- close drawer
        />
      )}
    </div>
  )
}

export default Reel
