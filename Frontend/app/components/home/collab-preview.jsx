import { useState, useEffect } from "react";
import { apiFetch } from "../../lib/apiFetch";
import "./collab-preview.css";

export default function CollabPreview() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await apiFetch(`/api/requests`);

      if (!response.ok) {
        throw new Error("Failed to fetch requests");
      }

      const data = await response.json();
      console.log("Requests data:", data);
      setRequests(data.slice(0, 3));
    } catch (err) {
      setError(err.message);
      console.error("Error fetching requests:", err);
    } finally {
      setLoading(false);
    }
  };

  const getCreatorNames = (request) => {
    if (request.people && Array.isArray(request.people)) {
      return request.people;
    }
    if (request.name) {
      return [request.name];
    }
    return [];
  };

  /* ======================= 1 ======================= */
  const getCreatorPictures = (request) => {
    if (request.media) {
      if (Array.isArray(request.media)) {
        return request.media;
      }

      try {
        const parsed = JSON.parse(request.media);

        if (Array.isArray(parsed)) {
          return parsed;
        } else {
          return [request.media];
        }
      } catch (e) {
        return [request.media];
      }
    }
    return [];
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const posted = new Date(dateString);
    const diffMs = now - posted;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffHours < 1) return "Just now";
    if (diffHours === 1) return "1 hour ago";
    if (diffHours < 24) return `${diffHours} hours ago`;

    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return "1 day ago";
    return `${diffDays} days ago`;
  };

  if (loading) {
    return <div className="collab-loading">Loading collab requests...</div>;
  }

  if (error) {
    return <div className="collab-error">Error: {error}</div>;
  }

  if (requests.length === 0) {
    return <div className="collab-empty">No collab requests found</div>;
  }

  return (
    <section className="collab-section">
      <header className="collab-header">
        <h2 className="collab-title">Collaboration Requests</h2>
      </header>

      <div className="collab-scroll-container">
        <ul className="collab-requests-list">
          {requests.map((request) => {
            const creatorNames = getCreatorNames(request);
            return (
              <li key={request.id} className="collab-card">
                <header className="collab-card-header">
                  <div className="collab-avatars">
                    {/* ======================= 1 ======================= */}
                    {getCreatorPictures(request).map((picture, index) => (
                      <img
                        key={index}
                        src={picture}
                        alt={getCreatorNames(request)[index]}
                        className="collab-user-avatar"
                      />
                    ))}
                  </div>
                  <p className="collab-user-info">
                    {creatorNames.join(" & ")} looking for a #
                    {request.instrument}
                  </p>
                </header>

                <div className="collab-card-divider"></div>

                <div className="collab-card-content">
                  <h3 className="collab-card-title">{request.title}</h3>
                  <p className="collab-card-description">
                    {request.description}
                  </p>

                  <footer className="collab-card-footer">
                    <div className="collab-card-left">
                      <button className="collab-read-more">Read more</button>
                    </div>
                    <div className="collab-card-right">
                      <span className="collab-location">
                        {request.location}
                      </span>
                      <span className="dash">-</span>
                      <time className="collab-time-posted">
                        {getTimeAgo(request.created_at)}
                      </time>
                    </div>
                  </footer>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <button className="more-collabs-button">See more collabs</button>
    </section>
  );
}
