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
    <div className="replies-container">
      <div className="replies-list">
        {replies.map((reply) => (
          <div key={reply.id} className="reply-card">
            <div className="reply-connector"></div>
            <div className="reply-content">
              <div className="reply-header">
                <img
                  src={reply.profile_picture}
                  alt={reply.name || "User"}
                  className="replier-profile-pic"
                ></img>
                <p className="replier-name">{reply.name || "Unknown"}</p>
              </div>
              <p className="reply-message">{reply.message}</p>
              <div className="likes-and-reply">
                <div className="comment-likes">
                  <FaRegHeart /> {reply.likes}
                </div>
                <BsReply className="reply-icon" />
              </div>
              <Replies commentId={reply.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
