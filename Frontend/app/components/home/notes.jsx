import { useState, useEffect } from "react";
import {
  FaHeart,
  FaRegHeart,
  FaRegComment,
  FaRegBookmark,
  FaBookmark,
  FaRegShareSquare,
  FaRegEye,
  FaEyeSlash,
  FaExclamationCircle,
} from "react-icons/fa";
import { SlActionRedo } from "react-icons/sl";
import { BsThreeDots } from "react-icons/bs";
import { apiFetch } from "../../lib/apiFetch";
import Comments from "./comments";
import "./notes.css";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likedNotes, setLikedNotes] = useState(new Set());
  const [openComments, setOpenComments] = useState(new Set());
  const [openOptions, setOpenOptions] = useState(new Set());
  const [savedNotes, setSavedNotes] = useState(new Set());
  const [hiddenUsers, setHiddenUsers] = useState(new Set());

  /* ======================= 1 ======================= */
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await apiFetch(`/api/notes`);

      if (!response.ok) {
        throw new Error("Failed to fetch notes");
      }

      const data = await response.json();
      const sortedNotes = data.sort((a, b) => {
        const dateA = new Date(a.created_at || 0);
        const dateB = new Date(b.created_at || 0);
        return dateB - dateA;
      });
      setNotes(sortedNotes);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching notes:", err);
    } finally {
      setLoading(false);
    }
  };

  /* ======================= 2 ======================= */
  const getAuthorNames = (people) => {
    if (!people) return [];

    if (Array.isArray(people) && people.length > 0) {
      return people;
    }

    if (typeof people === "object" && !Array.isArray(people)) {
      if (people.friends && people.friends.length > 0) {
        return people.friends;
      }
      if (people.people && people.people.length > 0) {
        return people.people;
      }
      const firstKey = Object.keys(people)[0];
      if (
        firstKey &&
        Array.isArray(people[firstKey]) &&
        people[firstKey].length > 0
      ) {
        return people[firstKey];
      }
    }

    return [];
  };

  const getTags = (tags) => {
    if (!tags) return [];
    if (Array.isArray(tags)) return tags;
    if (typeof tags === "object") {
      const values = Object.values(tags);
      if (values.length > 0 && Array.isArray(values[0])) {
        return values[0];
      }
      return values;
    }
    return [];
  };

  /* ======================= 3 ======================= */
  const getAvatarForName = (name) => {
    const avatarMap = {
      Tasha: "/post-images/woman-singing.png",
      Marko: "/users/david.png",
      Jean: "/users/jonas.png",
      Jonas: "/users/jonas.png",
      Guy: "/users/victor.png",
      Victor: "/users/victor.png",
      Peter: "/users/peter.png",
    };
    return avatarMap[name] || "/users/default-avatar.jpg";
  };

  /* ======================= 4 ======================= */
  const toggleSet = (set, id) => {
    const newSet = new Set(set);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    return newSet;
  };

  const toggleLike = (noteId) => {
    setLikedNotes((prev) => toggleSet(prev, noteId));

    setNotes((prev) =>
      prev.map((note) => {
        if (note.id === noteId) {
          const isCurrentlyLiked = likedNotes.has(noteId);
          return {
            ...note,
            likes: isCurrentlyLiked ? note.likes - 1 : note.likes + 1,
          };
        }
        return note;
      })
    );
  };

  const toggleComments = (noteId) => {
    setOpenComments((prev) => toggleSet(prev, noteId));
  };

  const toggleOptions = (noteId) => {
    setOpenOptions((prev) => toggleSet(prev, noteId));
  };

  const toggleSave = (noteId) => {
    setSavedNotes((prev) => toggleSet(prev, noteId));
  };

  const toggleHideUser = (noteId) => {
    setHiddenUsers((prev) => toggleSet(prev, noteId));
  };

  if (loading) {
    return (
      <div className="notes-loading">
        <p>Loading notes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="notes-error">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="notes-empty">
        <p>No notes found</p>
      </div>
    );
  }

  return (
    <main className="notes-container">
      {notes.map((note) => {
        /* ======================= 2 ======================= */
        const authorNames = getAuthorNames(note.people);
        const authorNameString = authorNames.join(", ") || "Unknown";
        const tags = getTags(note.tags);
        const isCommentsOpen = openComments.has(note.id);
        const isOptionsOpen = openOptions.has(note.id);
        const isNoteSaved = savedNotes.has(note.id);
        const isUserHidden = hiddenUsers.has(note.id);

        return (
          <article key={note.id} className="note-card">
            <div className="note-content">
              <header className="note-author">
                <div className="author-info">
                  <div
                    className="author-avatars"
                    role="img"
                    aria-label={`${authorNameString}'s profile picture${authorNames.length > 1 ? "s" : ""}`}
                  >
                    {/* ======================= 2 ======================= */}
                    {authorNames.map((name, index) => (
                      <img
                        key={index}
                        /* ======================= 3 ======================= */
                        src={getAvatarForName(name)}
                        alt={`${name}'s avatar`}
                        className="author-avatar"
                        style={{ zIndex: authorNames.length - index }}
                      />
                    ))}
                  </div>
                  <span className="author-name">{authorNameString}</span>
                  {tags.length > 0 && (
                    <ul className="tags-container" aria-label="Tags">
                      {tags.map((tag, index) => (
                        <li key={index} className="tag-bubble">
                          #{tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <nav className="options-container">
                  <button
                    className="options-button"
                    onClick={() => toggleOptions(note.id)}
                    aria-label="More options"
                    aria-expanded={isOptionsOpen}
                    aria-controls={`options-menu-${note.id}`}
                  >
                    <BsThreeDots aria-hidden="true" />
                  </button>
                  {isOptionsOpen && (
                    <menu
                      id={`options-menu-${note.id}`}
                      className="options-dropdown"
                    >
                      <li>
                        {/* ======================= 4 ======================= */}
                        <button
                          className="option-item"
                          onClick={() => toggleSave(note.id)}
                          aria-label={
                            isNoteSaved ? "Remove from saved" : "Save note"
                          }
                        >
                          {isNoteSaved ? (
                            <>
                              <FaBookmark
                                className="option-icon"
                                aria-hidden="true"
                              />
                              Remove from saved
                            </>
                          ) : (
                            <>
                              <FaRegBookmark
                                className="option-icon"
                                aria-hidden="true"
                              />
                              Save note
                            </>
                          )}
                        </button>
                      </li>
                      <li>
                        <button className="option-item" aria-label="Share note">
                          <FaRegShareSquare
                            className="option-icon"
                            aria-hidden="true"
                          />
                          Share note
                        </button>
                      </li>
                      <li>
                        {/* ======================= 4 ======================= */}
                        <button
                          className="option-item"
                          onClick={() => toggleHideUser(note.id)}
                          aria-label={
                            isUserHidden
                              ? "Show notes from this user"
                              : "Hide notes from this user"
                          }
                        >
                          {isUserHidden ? (
                            <>
                              <FaEyeSlash
                                className="option-icon"
                                aria-hidden="true"
                              />
                              Show notes from this user
                            </>
                          ) : (
                            <>
                              <FaRegEye
                                className="option-icon"
                                aria-hidden="true"
                              />
                              Hide notes from this user
                            </>
                          )}
                        </button>
                      </li>
                      <li>
                        <button
                          className="option-item"
                          aria-label="Report note"
                        >
                          <FaExclamationCircle
                            className="option-icon"
                            aria-hidden="true"
                          />
                          Report note
                        </button>
                      </li>
                    </menu>
                  )}
                </nav>
              </header>

              <div className="note-body">
                <h2 className="note-title">{note.title}</h2>
                {note.media && (
                  <figure>
                    <img
                      src={note.media}
                      alt={`Image for ${note.title}`}
                      className="note-image"
                    />
                  </figure>
                )}
                <p className="note-description">{note.description}</p>
              </div>

              <footer className="note-actions" aria-label="Post actions">
                {/* ======================= 4 ======================= */}
                <button
                  className="action-button"
                  onClick={() => toggleLike(note.id)}
                  aria-label={`${likedNotes.has(note.id) ? "Unlike" : "Like"} (${note.likes || 0} likes)`}
                  aria-pressed={likedNotes.has(note.id)}
                >
                  {likedNotes.has(note.id) ? (
                    <FaHeart className="action-icon liked" aria-hidden="true" />
                  ) : (
                    <FaRegHeart className="action-icon" aria-hidden="true" />
                  )}
                  <span className="action-count" aria-hidden="true">
                    {note.likes || 0}
                  </span>
                </button>

                {/* ======================= 4 ======================= */}
                <button
                  className="action-button"
                  onClick={() => toggleComments(note.id)}
                  aria-label="Toggle comments"
                  aria-expanded={isCommentsOpen}
                  aria-controls={`comments-${note.id}`}
                >
                  <FaRegComment
                    className={`action-icon ${isCommentsOpen ? "active" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <button className="action-button" aria-label="Share">
                  <SlActionRedo className="action-icon" aria-hidden="true" />
                </button>
              </footer>
            </div>

            {isCommentsOpen && (
              <Comments noteId={note.id} id={`comments-${note.id}`} />
            )}
          </article>
        );
      })}
    </main>
  );
}
