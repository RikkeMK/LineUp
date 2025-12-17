import { useState, useEffect } from "react";
import { FaRegHeart } from "react-icons/fa";
import { BsReply } from "react-icons/bs";
import { apiFetch } from "../../lib/apiFetch";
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

  const fetchComments = async () => {
    try {
      const response = await apiFetch(`/api/comments/${noteId}`);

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
    <section className="comment-section" aria-label="Comments">
      <form
        onSubmit={handleSubmit}
        className="comment-form"
        aria-label="Add a comment"
      >
        <div className="form-input-group">
          <label htmlFor={`comment-input-${noteId}`} className="sr-only">
            Leave a comment
          </label>
          <input
            id={`comment-input-${noteId}`}
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Leave a comment"
            className="comment-input"
            aria-describedby={`comment-hint-${noteId}`}
          />
          <button
            type="submit"
            disabled={!newComment.trim()}
            className="submit-button"
            aria-label="Post comment"
          >
            Post
          </button>
        </div>
      </form>

      {comments.length === 0 ? (
        <p className="empty-state">No comments yet. Be the first to comment!</p>
      ) : (
        <ul className="comments-list">
          {comments.map((comment) => (
            <li key={comment.id}>
              <article className="comment-card">
                <header className="comment-header">
                  <img
                    src={comment.profile_picture}
                    alt={`${comment.name || "User"}'s profile picture`}
                    className="comment-profile-pic"
                  />
                  <span className="commenter-name">
                    {comment.name || "Unknown"}
                  </span>
                </header>
                <p className="comment-message">{comment.message}</p>
                <footer className="comment-likes-and-reply">
                  <button
                    className="comment-likes"
                    aria-label={`${comment.likes} likes`}
                  >
                    <FaRegHeart aria-hidden="true" />
                    <span>{comment.likes}</span>
                  </button>
                  <button
                    className="reply-button"
                    aria-label="Reply to comment"
                  >
                    <BsReply className="reply-icon" aria-hidden="true" />
                  </button>
                </footer>
                <Replies commentId={comment.id} />
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
