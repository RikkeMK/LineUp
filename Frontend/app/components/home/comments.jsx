import { useState, useEffect } from "react";
import { FaRegHeart, FaArrowUp } from "react-icons/fa";
import { BsReply } from "react-icons/bs";
import { apiFetch } from "../../lib/apiFetch";
import Replies from "./replies";
import "./comments.css";

/* I pass `noteId` as a parameter in the function, so i can reference it later on in my html, for the comments to see what note they're connected to  */
export default function Comments({ noteId }) {
  /* My first `useState` is for the comments, starting with an empty array */
  const [comments, setComments] = useState([]);

  /* My second `useState` is for the loading state, starting with a `true` boolean */
  const [loading, setLoading] = useState(true);

  /* My third `useState` is for any errors, starting as `null`, since we don't expect there to be errors at the beginning */
  const [error, setError] = useState(null);

  /* Then my final `useState´ is for posting a new comment, starting with an empty string */
  const [newComment, setNewComment] = useState("");

  /* The `useEffect` (Blocker to make sure all of the things inside here only loads once per component initialization) says... */
  useEffect(() => {
    /* ...if `noteId` is present... */
    if (noteId) {
      /* ...fetch the comments for that note (`fetchComments` functionality defined in coming function) */
      fetchComments();

      /* Otherwise... */
    } else {
      /* ...set the loading state to false */
      setLoading(false);
    }
    /* And this only happens in cases with a present `noteId` */
  }, [noteId]);

  /* This is my api fetch call for the comments part of my database */
  const fetchComments = async () => {
    /* I wrap in try/catch */
    try {
      /* I store the response from the endpoint in a variable */
      const response = await apiFetch(`/api/comments/${noteId}`);

      /* I handle any error of said response not going through */
      if (!response.ok) {
        throw new Error(`Failed to fetch comments: ${response.status}`);
      }

      /* Then i store the parsed JSON response in a variable */
      const data = await response.json();

      /* And set the comments `useState` to said data */
      setComments(data);

      /* Then i catch any built in errors */
    } catch (err) {
      setError(err.message);

      /* And include a `console.error` for developer debugging */
      console.error("Error fetching comments:", err);

      /* Lastly, i set the loading state to false (Granted this function goes through) */
    } finally {
      setLoading(false);
    }
  };

  /* Then i have a function to handle the submit of my form (even though i haven't implemented any actual form submitting functionality) */
  const handleSubmit = (e) => {
    /* I prevent the default behaviour of the form submit, so that the page doesn't reload and send me to the top every time i press the submit button */
    e.preventDefault();
  };

  /* If the loading state from earlier is true... */
  if (loading) {
    /* ...i return a loading message */
    return <div className="loading-message">Loading comments...</div>;
  }

  /* If the error state from earlier changes from `null`... */
  if (error) {
    /* ...i return an error message */
    return <div className="error-message">Error: {error}</div>;
  }

  return (
    <section className="comment-section" aria-label="Comments">
      <form
        /* I make sure my own submit functionality intercepts any default behaviour */
        onSubmit={handleSubmit}
        className="comment-form"
        aria-label="Add a comment"
      >
        <div className="form-input-group">
          {/* The reason i have `noteId` inside the `htmlFor`, is because the `noteId` can change dynamically, and when mapping notes from a database, this is the only way to make sure that all of the comments are under their respective post */}
          <label htmlFor={`comment-input-${noteId}`} className="sr-only">
            Leave a comment
          </label>
          <input
            /* This is the id the laebl uses to reference */
            id={`comment-input-${noteId}`}
            type="text"
            /* The value is the `useState` from earlier, which starts as an ampty string */
            value={newComment}
            /* Then when the contents of the form changes, the `useState` is updated with the new "target value", which is just the new content of the form */
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Leave a comment"
            className="comment-input"
          />
          <button
            type="submit"
            className="submit-button"
            aria-label="Post comment"
          >
            <FaArrowUp />
          </button>
        </div>
      </form>

      {/* If the length of the comments array from the `useState` is empty...*/}
      {comments.length === 0 ? (
        /* ...i handle that scenario with a message */
        <p className="empty-state">No comments yet. Be the first to comment!</p>
      ) : (
        /* Otherwise... */
        /* I show the comments list */
        <ul className="comments-list">
          {/* Where i map all of the comments, and pass a parameter, so i can extract the values of the supabase table */}
          {comments.map((comment) => (
            /* I bind the id of the comment to the key of the `li`, for better compatiblity with modern react and `useState` manipulation, if the id were ever to change dynamically */
            <li key={comment.id}>
              <article className="comment-card">
                <header className="comment-header">
                  <img
                    src={comment.profile_picture}
                    alt={`${comment.name || "User"}'s profile picture`}
                    className="comment-profile-pic"
                  />
                  {/* Here i just use "Unknown" as a fallback for the commentor not having a name (Should never happen because of login being required, so i guess i can just delete that) */}
                  <span className="commenter-name">
                    {comment.name || "Unknown"}
                  </span>
                </header>
                <p className="comment-message">{comment.message}</p>
                <footer className="comment-likes-and-reply">
                  {/* I use the number of likes from supabase to help screen readers also read the correct number of likes */}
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
