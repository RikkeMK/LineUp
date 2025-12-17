import { useState, useEffect } from "react";
import { FaRegHeart } from "react-icons/fa";
import { BsReply } from "react-icons/bs";
import { apiFetch } from "../../lib/apiFetch";
import "./replies.css";

export default function Replies({ commentId }) {
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (commentId) {
      fetchReplies();
    }
  }, [commentId]);

  const fetchReplies = async () => {
    try {
      const response = await apiFetch(`/api/replies/${commentId}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch replies: ${response.status}`);
      }

      const data = await response.json();

      const sortedReplies = data.sort((b, a) => {
        const dateA = new Date(a.created_at || 0);
        const dateB = new Date(b.created_at || 0);
        return dateB - dateA;
      });
      setReplies(sortedReplies);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching replies:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading-message">Loading replies...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  if (replies.length === 0) {
    return null;
  }

  return (
    <section className="replies-container" aria-label="Replies">
      <ul className="replies-list">
        {replies.map((reply) => (
          <li key={reply.id} className="reply-item">
            <article className="reply-card">
              <div className="reply-connector" aria-hidden="true"></div>
              <div className="reply-content">
                <header className="reply-header">
                  <img
                    src={reply.profile_picture}
                    alt={`${reply.name || "User"}'s profile picture`}
                    className="replier-profile-pic"
                  />
                  <span className="replier-name">
                    {reply.name || "Unknown"}
                  </span>
                </header>
                <p className="reply-message">{reply.message}</p>
                <footer className="likes-and-reply">
                  <button
                    className="comment-likes"
                    aria-label={`${reply.likes} likes`}
                  >
                    <FaRegHeart aria-hidden="true" />
                    <span>{reply.likes}</span>
                  </button>
                  <button
                    className="reply-button"
                    aria-label="Reply to this comment"
                  >
                    <BsReply className="reply-icon" aria-hidden="true" />
                  </button>
                </footer>
                <Replies commentId={reply.id} />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
