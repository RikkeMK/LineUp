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

/* I start by defining my function, no parameters, since this is the main thing all of the parameters depend on (comments, replies) */
export default function Notes() {
  /* The first `useState` is for the notes themselves, starting with an empty array */
  const [notes, setNotes] = useState([]);

  /* The second `useState` is for the loading state, starting with true */
  const [loading, setLoading] = useState(true);

  /* The third `useState´ is for the errors, starting as null, expecting no errors */
  const [error, setError] = useState(null);

  /* The fourth `useState` is for the visual of liking a note, starting as `new Set`, which is a way of storing unique sets of data with built-in methods like `.has()`, `.add()`, and `.delete()`. The likes are not going to be connected to the supabase, but is going to be a hard coded solution to give the illusion of liking/removing a like from something */
  const [likedNotes, setLikedNotes] = useState(new Set());

  /* The fifth `useState` is for the action of opening the comments section, also starting with a `new Set` (of data) */
  const [openComments, setOpenComments] = useState(new Set());

  /* The sixth `useState` is for the action of opening the options menu, also starting with a `new Set` */
  const [openOptions, setOpenOptions] = useState(new Set());

  /* The seventh `useState` is for the action of saving the notes or undoing so, which is inside of the previous options menu. It's supposed to have no functionality, it'a just hard coded. This also starts with a `new Set`, which is what enables the adding/removing of an id, making it possible to hard code */
  const [savedNotes, setSavedNotes] = useState(new Set());

  /* The eighth `useState` is for the action of hiding a user or undoing so, which is also hardcoded like the state above. */
  const [hiddenUsers, setHiddenUsers] = useState(new Set());

  /* Then i wrap my fetch api call inside a `useEffect` to make sure the fetch call isn't called indefinitely */
  useEffect(() => {
    fetchNotes();
  }, []);

  /* I then have a simple api fetch call (arrow) function */
  const fetchNotes = async () => {
    /* That i wrap in a try/catch for built-in error handling */
    try {
      /* Where i start by setting the `loading` state to `true`, since none of the content is fetched from the database yet */
      setLoading(true);

      /* Then i store the api call from the corresponding endpoint inside a variable */
      const response = await apiFetch(`/api/notes`);

      /* Then i handle any errors for the process of connecting to the server to fetch the data from said endpoint */
      if (!response.ok) {
        throw new Error("Failed to fetch notes");
      }

      /* Then i store the parsed json data recieved in a variable */
      const data = await response.json();

      /* Then i create a function to sort the data, starting by telling the sorting algorithm that it only needs 2 elements (a & b) to understand the way i want the content sorted */
      const sortedNotes = data.sort((a, b) => {
        /* Then i store 2 different instances of dates, both taking the `created_at` value from the supabase table */
        const dateA = new Date(a.created_at || 0);
        const dateB = new Date(b.created_at || 0);

        /* And then i subtract the first date from the second, thereby making the order of the content descending, showing the newest post first */
        return dateB - dateA;
      });

      /* Then i set the `notes` state to the sorted notes i just defined */
      setNotes(sortedNotes);

      /* Then i catch any errors with try/catch built in error handling */
    } catch (err) {
      /* Then i set the `error` state to the catched error, with a message (that `message` is from the `Error` property which was thrown earlier) */
      setError(err.message);

      /* And i also include a `console.error` for developer debugging */
      console.error("Error fetching notes:", err);

      /* Then at last, i set the `loading` state to false, since this `finally` part only happens if either the content loaded (try), or the content failed to load (catch) */
    } finally {
      setLoading(false);
    }
  };

  /* The i have an arrow function, where i pass a parameter, so i can easily call back to this in my html later */
  const getAuthorNames = (people) => {
    /* If there is no data in the `people` cell of the supabase data, this function exits early */
    if (!people) return [];

    /* Then if the `people` cell data is an array, and the length of said array is over 0, i return the data of that cell */
    if (Array.isArray(people) && people.length > 0) {
      return people;
    }

    /* Then since i have both arrays and json objects inside the `people` data cells, i also handle if the type of data is an object */

    /* So if the type of data in the `people` cell is an object, and is therefore not a direct array... */
    if (typeof people === "object" && !Array.isArray(people)) {
      /* The data in supabase is very confusing, but the objects are called either "friends" or "people", even though the column already is called `people` */

      /* So in that case, if the object is called `friends`, and that object is longer than 0... */
      if (people.friends && people.friends.length > 0) {
        /* I return the data from that object */
        return people.friends;
      }

      /* Likewise, if the object is called `people`, and the object is longer than 0... */
      if (people.people && people.people.length > 0) {
        /* I return the data from that object */
        return people.people;
      }

      /* Then i use `Object.keys`, to return an array of the object's names, so i can store the first name (array element 0), and store it in a variable */
      const firstKey = Object.keys(people)[0];

      /* Then if... */
      if (
        /* ...`firstKey` exists, and... */
        firstKey &&
        /* ...if the value of `people[firstKey]` is an array (which is not guaranteed from a JSON object), and... */
        Array.isArray(people[firstKey]) &&
        /* ...the length of that array is not empty... */
        people[firstKey].length > 0
      ) {
        /* ...i return the data of that first object */
        return people[firstKey];
      }
    }

    /* Otherwise, i return an empty array, just so the function doesn't return `undefined` and break it */
    return [];
  };

  /* Then i have an arrow function where i pass a parameter, again for easy access to this in the html later */
  const getTags = (tags) => {
    /* If it doesn't exist, exit early */
    if (!tags) return [];

    /* If it does exist, and is in an array, return the value of it */
    if (Array.isArray(tags)) return tags;

    /* Here we have the same problem as before, where the data types are spread out */

    /* So if the type of data in the `tags` column is an object... */
    if (typeof tags === "object") {
      /* ...i do the same as earlier, storing the value of the `tags` data cells, essentially extracting the data */
      const values = Object.values(tags);

      /* If the length of that `values` array is longer than 0, and if the first object of that array is also an array...  */
      if (values.length > 0 && Array.isArray(values[0])) {
        /* ...i return that value */
        return values[0];
      }
      /* If not an array, i just return the variable itself */
      return values;
    }

    /* And then i have a fallback array so the function doesn't break */
    return [];
  };

  /* Then i have a toggle arrow function, where i pass 2 parameters, `set` for easy access on the html, and `id` to make this function clearer to read and understand */
  const toggleSet = (set, id) => {
    /* Then i create a new set instance from the existing set provided by the `useState`, which creates a copy to manipulate, so i don't modify the original */
    const newSet = new Set(set);

    /* If that variable has an id */
    if (newSet.has(id)) {
      /* I delete said id */
      newSet.delete(id);

      /* Otherwise.. */
    } else {
      /* ...i add an id */
      newSet.add(id);
    }

    /* Either way i end with returning the value of the variable i defined */
    return newSet;
  };

  /* This is the functionality for toggling likes on and off, essentially mimicking liking a post/removing a like. I pass the `noteId` from the database so it knows which note to toggle on/off for */
  const toggleLike = (noteId) => {
    /* I start by calling `setLikedNotes` with a function, where `prev` represents the previous state of `likedNotes` that is built-in with React */
    setLikedNotes((prev) => toggleSet(prev, noteId));

    /* This is my function for displaying the illusion that the user has liked a note */

    /* I call `setNotes` with a function, where React again provides the previous state of the note as `prev`, which i then pass as a parameter */
    setNotes((prev) =>
      /* Then i map through the previous state of the note, where each item is provided by `map` as the `note` parameter */
      prev.map((note) => {
        /* Then if the id of the note (from the `article`), matches the id from the note in supabase...  */
        if (note.id === noteId) {
          /* ...i use the `likedNotes` state from earlier, and check if it contains this note's ID, and store the (boolean) result in a variable */
          const isCurrentlyLiked = likedNotes.has(noteId);

          /* Then i return... */
          return {
            /* ...a spread operator, which copies all properties from the original `note` object into a new object, allowing me to override specific properties without manipulating the raw data of the original */
            ...note,

            /* I also set the `likes` property of the object, where if the note was already liked (previous variable), i decrease the count by 1, and if it wasn't liked, i increase it by 1 */
            likes: isCurrentlyLiked ? note.likes - 1 : note.likes + 1,
          };
        }

        /* And then lastly i return `note` unchanged for all the notes that don't match the `noteId` i'm toggling */
        return note;
      })
    );
  };

  /* Then for the next 4 functions, i use the `toggleSet` function i defined earlier, where i pass `noteId` from supabase as a parameter */
  const toggleComments = (noteId) => {
    /* This also repeats for the following 3 functions. Basically i pass a parameter to the function to set the state, and then reference my `toggleSet`, which handles all toggle functionality  */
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

  /* Then if the loading state is true... */
  if (loading) {
    /* ...i return a loading message */
    return (
      <div className="notes-loading">
        <p>Loading notes...</p>
      </div>
    );
  }

  /* And if the error state it no longer `null`... */
  if (error) {
    /* ...i return an error message */
    return (
      <div className="notes-error">
        <p>Error: {error}</p>
      </div>
    );
  }

  /* Then if the length of the `notes` array (from supabase) is 0... */
  if (notes.length === 0) {
    /* ...i return a message saying there are no notes */
    return (
      <div className="notes-empty">
        <p>No notes found</p>
      </div>
    );
  }

  return (
    <main className="notes-container">
      {/* I start by mapping all of the data from my `notes` state (which was fetched from Supabase), where `map` provides each note as a parameter */}
      {notes.map((note) => {
        /* Then i define some variables */

        /* First i use my `getAuthorNames` from eariler, and store the `people` column from supabase in a variable through that function */
        const authorNames = getAuthorNames(note.people);

        /* Then i use said variable to join both values of that data cell, and seperate them with a comma and a space */
        const authorNameString = authorNames.join(", ");

        /* Then i use my `getTags` from earlier to store the tags of the notes in a variable */
        const tags = getTags(note.tags);

        /* Then i check if the comment section of a note is present by checking if the comments has a corresponding note id */
        const isCommentsOpen = openComments.has(note.id);

        /* Same with the options menu */
        const isOptionsOpen = openOptions.has(note.id);

        /* Same with the (hard coded) ability to save a note through the options menu */
        const isNoteSaved = savedNotes.has(note.id);

        /* And also same with the (hard coded) ability to hide a user through the options menu */
        const isUserHidden = hiddenUsers.has(note.id);

        return (
          /* Then i set the id of the note to the key of the `article` contining the entire note, in case the value is changed, and for better compatibility with modern React */
          <article key={note.id} className="note-card">
            <div className="note-content">
              <header className="note-author">
                <div className="author-info">
                  <div
                    className="author-avatars"
                    role="img"
                    /* This kind of confusing `aria-label` is basically trying to handle both scenarios of either having 1 or 2 avatars connected to a note, and make the screen reader dynamically understand when to read what */

                    /* It takes the name of the people, and then puts some generic all-appliccable text, and then checks if the length of the names array is longer than 1, and if it is, add an `s`, and if not, leave blank, essentially handling both scenarios */
                    aria-label={`${authorNameString}'s profile picture${authorNames.length > 1 ? "s" : ""}`}
                  >
                    {/* Here i'm mapping over `authorNames` because, as i mentioned earlier, a note can have multiple authors, and i want to display one avatar image for each author with their name in the alt text */}
                    {authorNames.map((name, index) => (
                      <img
                        /* And since i'm creating a new map, i'm also going to need a new key for each item */
                        key={index}
                        src={getAvatarForName(name)}
                        alt={`${name}'s avatar`}
                        className="author-avatar"
                        style={{ zIndex: authorNames.length - index }}
                      />
                    ))}
                  </div>
                  <span className="author-name">{authorNameString}</span>

                  {/* Then if the length of the array in the `tags` cell is longer than 0... */}
                  {tags.length > 0 && (
                    /* ...i render this jsx */
                    <ul className="tags-container" aria-label="Tags">
                      {/* Mapping over all of the tags */}
                      {tags.map((tag, index) => (
                        /* Same thing here - new map = new key */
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
                    /* To use the `toggleOptions` properly, i need to enable is as an `onClick` for a button */
                    onClick={() => toggleOptions(note.id)}
                    aria-label="More options"
                    aria-expanded={isOptionsOpen}
                    aria-controls={`options-menu-${note.id}`}
                  >
                    <BsThreeDots aria-hidden="true" />
                  </button>
                  {/* Then if the options menu is open... */}
                  {isOptionsOpen && (
                    /* ...i render this jsx */
                    <menu
                      id={`options-menu-${note.id}`}
                      className="options-dropdown"
                    >
                      <li>
                        <button
                          className="option-item"
                          onClick={() => toggleSave(note.id)}
                          /* The i use the `isNoteSaved` state to dynamically tell the screen reader what to say */
                          aria-label={
                            isNoteSaved ? "Remove from saved" : "Save note"
                          }
                        >
                          {/* Then if the notes is saved (user action), this different information is displayed */}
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
                {/* Then i just do basic data extraction from the mapping earlier, to show the correct information for each part of the note */}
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
                <button
                  className="action-button"
                  onClick={() => toggleLike(note.id)}
                  aria-label={`${likedNotes.has(note.id) ? "Unlike" : "Like"} (${note.likes || 0} likes)`}
                  aria-pressed={likedNotes.has(note.id)}
                >
                  {/* I change the heart icon depending on the state of `likedNotes` */}
                  {likedNotes.has(note.id) ? (
                    <FaHeart className="action-icon liked" aria-hidden="true" />
                  ) : (
                    <FaRegHeart className="action-icon" aria-hidden="true" />
                  )}
                  <span className="action-count" aria-hidden="true">
                    {note.likes || 0}
                  </span>
                </button>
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
