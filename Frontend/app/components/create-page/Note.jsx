import { useState } from "react";

export default function Note() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [people, setPeople] = useState([]);
  const [tags, setTags] = useState([]);
  const [media, setMedia] = useState();

  const [showTags, setShowTags] = useState(false);
  const [showPeople, setShowPeople] = useState(false);
  const [showMedia, setShowMedia] = useState(false);

  const tag_options = [
    "question",
    "concert",
    "equipment",
    "tutorial",
    "music-theory",
    "recording",
    "guitar",
    "singing",
    "strings",
    "saxophone",
    "keys",
  ];

  const addTag = (tag) => {
    setTags([...tags, tag]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          people,
          title,
          description,
          media,
          tags,
        }),
      });
      const data = await response.json();
      console.log("Note created:", data);

      setTitle("");
      setDescription("");
      setPeople([]);
      setTags([]);
      setMedia(null);
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  return (
    <form className="create-page-form" onSubmit={handleSubmit}>
      {/* People */}
      <article className={`people-container ${showPeople ? "activated" : ""}`}>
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

      {/* Tags */}
      {!showTags && (
        <article
          className={`add-tags-container ${tags.length === 0 ? "reverse" : ""}`}
        >
          <div>
            {tags.map((tag) => (
              <div key={tag}>
                <span className="tag">#{tag}</span>
                <button
                  className="close-btn"
                  type="button"
                  onClick={() => setTags(tags.filter((item) => item !== tag))}
                >
                  <img src="/icons/close-btn.png" alt="" />
                </button>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setShowTags(true)}>
            + Add Tags
          </button>
        </article>
      )}

      {showTags && (
        <article className="tag-container">
          <div className="selected-tags-row">
            {tags.length === 0 && <h3>Tags</h3>}

            <div className="selected-tags-left">
              {tags.map((tag) => (
                <div>
                  <span key={tag} className="tag">
                    #{tag}
                  </span>
                  <button
                    className="close-btn"
                    type="button"
                    onClick={() => setTags(tags.filter((item) => item !== tag))}
                  >
                    <img src="/icons/close-btn.png" alt="" />
                  </button>
                </div>
              ))}
            </div>

            <button type="button" onClick={() => setShowTags(false)}>
              {tags.length === 0 ? "Cancel" : "Done"}
            </button>
          </div>
          <input type="text" placeholder="Search tags..." />
          <div>
            {tag_options.map((tag) => (
              <button
                className="tag"
                type="button"
                key={tag}
                onClick={() => addTag(tag)}
              >
                #{tag}
              </button>
            ))}
          </div>
        </article>
      )}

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
        placeholder="Write a description..."
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <div className="post-button-section">
        <button className="post-btn" type="submit">
          Post
        </button>
      </div>
    </form>
  );
}
