import { useState, useEffect } from "react";
import { FaRegHeart } from "react-icons/fa";
import { BsReply } from "react-icons/bs";
import { apiFetch } from "../../lib/apiFetch";
import "./replies.css";

/* Here i pass the id of the comment as a parameter, so i can reference it laster on in my html, to see what comments the replies are connected to */
export default function Replies({ commentId }) {
  /* My first `useState` is for the replies themselves, starting with an empty array */
  const [replies, setReplies] = useState([]);

  /* My second `useState` is for the loading state, which starts out as a `true` boolean */
  const [loading, setLoading] = useState(true);

  /* My third `useState` handles the errors, starting out as `null`, since we aren't expecting any errors */
  const [error, setError] = useState(null);

  /* This is my `useEffect`, to make sure that all of the elements inside only happens once per component initialization */
  useEffect(() => {
    /* If a `commentId` is present... */
    if (commentId) {
      /* ...we fetch the replies for that comment */
      fetchReplies();
    }

    /* And we make sure this `useEffect` only happens in instances of existing `commentId`'s */
  }, [commentId]);

  /* Then we have my fetch api call function */
  const fetchReplies = async () => {
    /* I start with a try/catch for easy error handling */
    try {
      /* I store my endpoint fetch inside a variable */
      const response = await apiFetch(`/api/replies/${commentId}`);

      /* I handle any connection errors for said fetch server response */
      if (!response.ok) {
        throw new Error(`Failed to fetch replies: ${response.status}`);
      }

      /* I then store the parsed JSON of said response in a variable */
      const data = await response.json();

      /* I then create a variable, where i tell the sort function that i only need 2 elements (a and b) to show how i want to sort the data */
      const sortedReplies = data.sort((a, b) => {
        /* I start by storing the date of the `created_at` value in my supabase in 2 seperate variables... */
        const dateA = new Date(a.created_at || 0);
        const dateB = new Date(b.created_at || 0);

        /* ...so i can then subtract the first date from the second, telling the sort function that the order is from oldest to newest (b to a) */
        return dateA - dateB;
      });

      /* I then set the `replies` `useState` from earlier to the new sorted replies, from oldest to newest */
      setReplies(sortedReplies);

      /* Then i catch any errors with the built in error handling of try/catch */
    } catch (err) {
      /* Then if an error occurs, i set the `error` from the `useState` earlier to said error, and also put a message onto it, which is also included natively in try/catch */
      setError(err.message);

      /* I also include a `console.error` for developer debugging */
      console.error("Error fetching replies:", err);

      /* Then if after either previous case happens... */
    } finally {
      /* I set the `loading` `useState` to false, to make sure the content replaces the loading icon */
      setLoading(false);
    }
  };

  /* If `loading`, meaning if the `loading` state from the `useState` is true... */
  if (loading) {
    /* ...I return a message indicating the content is loading */
    return <div className="loading-message">Loading replies...</div>;
  }

  /* If `error`, meaning if the `error` state from the `useState` is no longer `null`... */
  if (error) {
    /* I return an error message */
    return <div className="error-message">Error: {error}</div>;
  }

  return (
    <section className="replies-container" aria-label="Replies">
      <ul className="replies-list">
        {/* Here i map all of the replies from the fetch call, and set a parameter so i can extract the data form my supabase */}
        {replies.map((reply) => (
          /* I connect the id of the reply in supabase to the key of the list item, so that React knows to change the data if any new id comes in, or any id is changed */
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
                  <span className="replier-name">{reply.name}</span>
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
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
