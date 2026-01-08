import { useState, useEffect } from "react";
import { apiFetch } from "../../lib/apiFetch";
import "./collab-preview.css";

export default function CollabPreview() {
  /* I start by setting 3 usestates */

  /* The first one handles the requests themselves, starting with an empty array */
  const [requests, setRequests] = useState([]);

  /* The second one handles the loading state, starting with a `true` boolean */
  const [loading, setLoading] = useState(true);

  /* The third one handles the error state, starting with a `null` value */
  const [error, setError] = useState(null);

  /* Then i put `fetchRequests` inside the `useEffect`, to make sure i only fetch it once when the component first loads. Without the useEffect, the fetch would get called infinitely */
  useEffect(() => {
    fetchRequests();
  }, []);

  /* This is my arrow function that handles the fetch of my requests from my database api */
  const fetchRequests = async () => {
    /* I wrap the fetch call in a try/catch, to give me the best all-in-one package for error handling */
    try {
      /* First off i store the fetch in a variable, which is taken from the `/api/requests` endpoint in my `server.js` file */
      const response = await apiFetch(`/api/requests`);

      /* Then if the response from that endpoint doesn't go through (isn't ok), i throw an error */
      if (!response.ok) {
        throw new Error("Failed to fetch requests");
      }

      /* Then if the response goes through to the client, i store the response from the server as json inside a variable */
      const data = await response.json();

      /* Then i set `requests` from the `useState` to be the first 3 items of the database, by slicing from 0 to 3 */
      setRequests(data.slice(0, 3));

      /* Then i catch any errors with the try/catch model */
    } catch (err) {
      /* And i use the error `useState` to easily handle the error message if it appears */
      setError(err.message);

      /* Then for developer debugging, I inclice a `console.error`, since it includes a stack trace, and is better than a simple `console.log` in this scenario */
      console.error("Error fetching requests:", err);

      /* Then after all of the above has finished up, i set the loading state to `false`, so the loading element disappears, and the content can show on the page */
    } finally {
      setLoading(false);
    }
  };

  /* Then, since i have two different types of data in my supabase regarding the names of the authors, both normal string and arrays, i have this arrow function to handle that */

  /* I start by recieving the `request` as a parameter, and then pass it to the function */
  const getCreatorNames = (request) => {
    /* Then if `request.people` is present, and there also is an array, i return `request.people` */
    if (request.people && Array.isArray(request.people)) {
      return request.people;
    }

    /* And if `request.name` exists, i return a single name */
    if (request.name) {
      /* I put it in an array, since i return an array with either data later */
      return [request.name];
    }

    /* Then as a fallback, i return an empty array, in case the data is missing, so that the website doesn't crash */
    return [];
  };

  /* Then i do the same concept with the pictures of the avatars */

  /* First i pass the request database call as a parameter, so i can access the tables in supabase */
  const getCreatorPictures = (request) => {
    /* Then if the media cell has data... */
    if (request.media) {
      /* ...and if that data is inside an array... */
      if (Array.isArray(request.media)) {
        /* ...i return said media */
        return request.media;
      }

      /* THen i have a try/catch, since i'm parsing JSON */
      try {
        /* First i store the parsed JSON of the contents of the media cell in supabase in a variable */
        const parsed = JSON.parse(request.media);

        /* Then if the parsed JSON in an array... */
        if (Array.isArray(parsed)) {
          /* ...i return the parsed array */
          return parsed;

          /* Otherwise... */
        } else {
          /* ...i wrap the content of the media cell in an array */
          return [request.media];
        }

        /* Then if any errors in this process occurs, i default to return the content of the media cell in an array */
      } catch (e) {
        /* So either way, the end result is going to be inside an array */
        return [request.media];
      }
    }
    return [];
  };

  /* Then i have another arrow function to handle when the post was created */

  /* Then i put `dateString` as a parameter for this function */
  const getTimeAgo = (dateString) => {
    /* I set `now` as the current time */
    const now = new Date();

    /* Then i use `dateString` so i can create a different variable also including `new Date` */
    const posted = new Date(dateString);

    /* Then to show the difference between now and then, i subtract when it was posted from now, which then shows it in miliseconds */
    const diffMs = now - posted;

    /* Then, since the time from `new Date()` is calculated in miliseconds, i need to convert it to hours, which is done by taking 1000 ms times 60 (1 minute), and then times 60 again (1 hour) */
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    /* From the previous variable i can already handle 3 scenarios without any extra code */
    if (diffHours < 1) return "Just now";
    if (diffHours === 1) return "1 hour ago";
    if (diffHours < 24) return `${diffHours} hours ago`;

    /* And then since `diffHours` is in hours, i can divide it by 24 to get how many days it's been between `now` and `posted`, which is ultimately what get's returned */
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return "1 day ago";
    return `${diffDays} days ago`;
  };

  /* Here i handle the loading state set in the fetch */
  if (loading) {
    return <div className="collab-loading">Loading collab requests...</div>;
  }

  /* Same thing with the error state */
  if (error) {
    return <div className="collab-error">Error: {error}</div>;
  }

  /* And if the length of the `requests` array is empty, i have accompanying text to that */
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
          {/* Here i map all of the requests */}
          {requests.map((request) => {
            return (
              /* In order for React to be able to notice if the item has changed, i bind the id for each request to the key of the list item */
              <li key={request.id} className="collab-card">
                <header className="collab-card-header">
                  <div className="collab-avatars">
                    {/* Then i map the pictures, and use the index (the item's place in the array) as the unique identifier (key) */}
                    {getCreatorPictures(request).map((picture, index) => (
                      <img
                        /* From there i can handle both miltuple and single pictures with normal basic syntax */
                        key={index}
                        src={picture}
                        alt={getCreatorNames(request)[index] || "Creator"}
                        className="collab-user-avatar"
                      />
                    ))}
                  </div>
                  <p className="collab-user-info">
                    {/* Then in order to handle both cases of names, i use the getCreatorNames function from earlier to handle both data types, and join them with "and", and with a fallback if neither exists */}
                    {getCreatorNames(request).join(" and ") || "Unknown"}{" "}
                    looking for a #{request.instrument}
                  </p>
                </header>

                {/* Then i just do some regular data binding with the database i have available */}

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
                        {/* Here i call the function i made earler, and i guess it's just to format it so it doesn't look overwhelming */}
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
