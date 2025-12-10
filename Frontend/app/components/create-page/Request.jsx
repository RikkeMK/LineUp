import { useState } from "react";

export default function Request() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [genres, setGenre] = useState([]);
  const [media, setMedia] = useState();
  const [location, setLocation] = useState("");
  const [paid_opp, setPaidOpp] = useState(null);

  const [showGenre, setShowGenre] = useState(false);
  const [showMedia, setShowMedia] = useState(false);
  const [showPeople, setShowPeople] = useState(false);

  const genre_options = [
    "Alternative",
    "Rock",
    "Metal",
    "Pop",
    "Rap",
    "R&B",
    "Country",
    "Blues",
    "Indie",
  ];

  const addGenre = (genre) => {
    setGenre([...genres, genre]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/api/request", {
        method: "POST",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          media,
          genres,
          location,
          paid_opp,
        }),
      });
      const data = await response.json();
      console.log("Request created:", data);

      setTitle("");
      setDescription("");
      // setPeople([]);
      setGenre([]);
      setMedia(null);
      setLocation("");
      setPaidOpp(null);
    } catch (error) {
      console.error("Error creating request:", error);
    }
  };

  return (
    <div>
      <form className="create-page-form" onSubmit={handleSubmit}>
        <article
          className={`people-container ${showPeople ? "activated" : ""}`}
        >
          <div>
            <div className="user">
              <img src="/users/freja.png" alt="" />
              <p>Freja</p>
            </div>
            {!showPeople ? (
              <button
                type="button"
                className="people-btn"
                onClick={() => setShowPeople(true)}
              >
                + Add people
              </button>
            ) : (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowPeople(false)}
              >
                Cancel
              </button>
            )}
          </div>
          {showPeople && (
            <article className="find-people-container">
              <input type="text" placeholder="Search people..." />
              <div className="add-people">
                <div>
                  <img src="/users/freja.png" alt="" />
                  <p>navn</p>
                </div>
                <button>+</button>
              </div>
              <div className="add-people">
                <div>
                  <img src="/users/freja.png" alt="" />
                  <p>navn</p>
                </div>
                <button>+</button>
              </div>
              <div className="add-people">
                <div>
                  <img src="/users/freja.png" alt="" />
                  <p>navn</p>
                </div>
                <button>+</button>
              </div>
              <div className="add-people">
                <div>
                  <img src="/users/freja.png" alt="" />
                  <p>navn</p>
                </div>
                <button>+</button>
              </div>
            </article>
          )}
        </article>
        <input
          className="create-input"
          type="text"
          placeholder="Write a title..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        {/* Media */}
        <article>
          {!showMedia && (
            <button
              type="button"
              className="media-btn"
              onClick={() => setShowMedia(true)}
            >
              + Add Media
            </button>
          )}

          {showMedia && (
            <div>
              <input
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                id="media-upload"
                onChange={(event) => {
                  const file = event.target.files[0];
                  if (file) {
                    setMedia(URL.createObjectURL(file));
                    setShowMedia(true);
                  }
                }}
              />
              <button
                type="button"
                className="media-btn"
                onClick={() => document.getElementById("media-upload").click()}
              >
                + Add Media
              </button>
              {showMedia && media && (
                <div className="media-preview">
                  <img src={media} alt="preview" />
                  <button
                    className="remove-media-btn"
                    type="button"
                    onClick={() => {
                      setMedia(null);
                      setShowMedia(false);
                    }}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          )}
        </article>

        <textarea
          className="input-description create-input"
          type="text"
          placeholder="Write a description..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        {/* Genre */}
        {!showGenre && (
          <article
            className={`add-tags-container ${genres.length === 0 ? "reverse" : ""}`}
          >
            <div>
              {genres.map((genre) => (
                <div key={genre}>
                  <span className="tag">#{genre}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setGenre(genres.filter((item) => item !== genre))
                    }
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => setShowGenre(true)}>
              + Add Genre
            </button>
          </article>
        )}

        {showGenre && (
          <article className="tag-container">
            <div className="selected-tags-row">
              {genres.length === 0 && <h3>Genres</h3>}

              <div className="selected-tags-left">
                {genres.map((genre) => (
                  <div>
                    <span key={genre} className="tag">
                      {genre}
                    </span>
                    <button
                      className="close-btn"
                      type="button"
                      onClick={() =>
                        setGenre(genres.filter((item) => item !== genre))
                      }
                    >
                      <img src="/icons/close-btn.png" alt="" />
                    </button>
                  </div>
                ))}
              </div>

              <button type="button" onClick={() => setShowGenre(false)}>
                {genres.length === 0 ? "Cancel" : "Done"}
              </button>
            </div>
            <input type="text" placeholder="Search genres..." />
            <div>
              {genre_options.map((genre) => (
                <button
                  className="tag"
                  type="button"
                  key={genre}
                  onClick={() => addGenre(genre)}
                >
                  {genre}
                </button>
              ))}
            </div>
          </article>
        )}

        <input
          className="create-input"
          type="text"
          placeholder="Add location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        />
        <div className="toggle">
          <label class="switch">
            <input type="checkbox" />
            <span class="slider round"></span>
          </label>
          <label htmlFor="">Paid opportunity</label>
        </div>
        <div className="post-button-section">
          <button className="post-btn">Post</button>
        </div>
      </form>
    </div>
  );
}
