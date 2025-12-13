import { useState, useEffect } from "react";
import { FaRegHeart } from "react-icons/fa";
import { BsReply } from "react-icons/bs";
import Replies from "./replies";
import "./comments.css";

export default function Comments({ noteId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    if (noteId) {
      fetchComments();
    } else {
      setLoading(false);
    }
  }, [noteId]);

  const apiUrl = import.meta.env.VITE_API_URL;

  const fetchComments = async () => {
    try {
      const response = await fetch(`${apiUrl}/api/comments/${noteId}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch comments: ${response.status}`);
      }

      const data = await response.json();
      setComments(data);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching comments:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Comment to post:", newComment);
  };

  if (loading) {
    return <div className="loading-message">Loading comments...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  return (
    <div className="comment-section">
      <form onSubmit={handleSubmit} className="comment-form">
        <div className="form-input-group">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Leave a comment"
            className="comment-input"
          />
          <button
            type="submit"
            disabled={!newComment.trim()}
            className="submit-button"
          >
            Post
          </button>
        </div>
      </form>

      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="empty-state">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-card">
              {/* For the header, we need to either implement commentor's profile picture and name in the "comments" table in supabase, or else i'm going to have to figure out some kind of way to hardcode it, even though we map everything else */}
              <div className="comment-header">
                <p className="comment-profile-pic">{comment.profile_picture}</p>
                <p className="commenter-name">{comment.name || "Unknown"}</p>
              </div>
              <p className="comment-message">{comment.message}</p>
              <div className="comment-likes-and-reply">
                <div className="comment-likes">
                  <FaRegHeart /> {comment.likes}
                </div>
                <BsReply className="reply-icon" />
              </div>
              <Replies commentId={comment.id} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
