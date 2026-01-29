import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../styles/commentDrawer.css';

const CommentDrawer = ({ reel, onClose }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  // Fetch comments for the selected reel
  useEffect(() => {
    if (!reel) return;

    const fetchComments = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/food/comments/${reel._id}/${reel.foodPartner._id}`,
          { withCredentials: true }
        );

        // Normalize comments (likes no longer needed)
        const normalized = (res.data.comments || []).map(c => ({
          ...c,
        }));

        setComments(normalized);
      } catch (err) {
        console.error("Failed to fetch comments:", err);
        setComments([]);
      }
    };

    fetchComments();
  }, [reel]);

  // Add a new comment
  const submitComment = async () => {
    if (!newComment.trim() || !reel || !reel.foodPartner) return;

    try {
      const res = await axios.post(
        "http://localhost:3000/api/food/comments",
        {
          foodId: reel._id,
          foodPartnerId: reel.foodPartner._id,
          text: newComment
        },
        { withCredentials: true }
      );

      const added = {
        ...(res.data.comment || {}),
      };

      setComments(prev => [...prev, added]);
      setNewComment("");
    } catch (err) {
      console.error("Failed to post comment:", err);
    }
  };

  return (
    <div className="comment-drawer open">
      {/* Header */}
      <div className="comment-header">
        <span>Comments</span>
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>

      {/* Comments List */}
      <div className="comment-list">
        {comments.length > 0 ? (
          comments.map((c, idx) => (
            <div key={c._id || idx} className="comment-item">
              <div className="comment-main">
                <div className="comment-meta">
                  <strong className="comment-email">
                    {c.user?.email || c.user?.name || "user@example.com"}
                  </strong>
                  <span className="comment-text"> {c.text}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-comments">No comments yet</p>
        )}
      </div>

      {/* Input */}
      <div className="comment-input">
        <input
          type="text"
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submitComment()}
        />
        <button onClick={submitComment}>Post</button>
      </div>
    </div>
  );
};

export default CommentDrawer;

