import { useState, useEffect } from "react";
import { apiFetch } from "../../lib/apiFetch";
import { motion, AnimatePresence } from "framer-motion";

export default function Note() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [people, setPeople] = useState([]);
  const [tags, setTags] = useState([]);
  const [media, setMedia] = useState();

  const [showTags, setShowTags] = useState(false);
  const [showPeople, setShowPeople] = useState(false);
  const [selectedPeople, setSelectedPeople] = useState([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    apiFetch(`/api/users`)
      .then((res) => res.json())
      .then((data) => {
        const filteredMusicians = data
          .filter((user) => user.user_type === "musician")
          .filter((user) => !user.name.toLowerCase().includes("lars"));
        setPeople(filteredMusicians);
      })
      .catch((err) => console.error("Failed to fetch users", err));
  }, []);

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

  // Temporary hardcoded user - easier for testing purposes. Replace with real auth user later.
  const currentUser = {
    id: "lars-id",
    name: 'Lars "The Man" Hansen',
    user_type: "musician",
  };

  const addPerson = (user) => {
    setSelectedPeople([...selectedPeople, user]);
    setShowPeople(false);
  };

  const removeSelectedPeople = () => {
    setSelectedPeople([]);
    setShowPeople(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSuccess(false);
    try {
      await new Promise((res) => setTimeout(res, 500));

      const response = await apiFetch(`/api/notes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          people: [currentUser, ...selectedPeople],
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
      setSelectedPeople([]);
      setTags([]);
      setMedia(null);

      setSuccess(true);
    } catch (error) {
      console.error("Error creating note:", error);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <form className="create-page-form" onSubmit={handleSubmit}>
      {/* People */}
      <section className={`${showPeople ? "activated" : ""}`}>
        <article className="user-container">
          <div className="user">
            <img src="https://thispersondoesnotexist.com/" alt="" />
            {/* Temporary hardcoded user */}
            {selectedPeople.length === 0 && <p>{currentUser.name}</p>}
          </div>

          {selectedPeople.map((user) => (
            <div className="user selected-user-container" key={user.id}>
              <img
                src={user.profile_picture_url || "/users/jonas.png"}
                alt={user.name}
              />
              <p>
                {/* Temporary hardcoded user */}
                {currentUser.name} and {user.name}
              </p>
            </div>
          ))}

          {!showPeople && selectedPeople.length === 0 && (
            <button
              type="button"
              className="people-btn hover"
              onClick={() => setShowPeople(true)}
            >
              + Add people
            </button>
          )}

          {showPeople && (
            <button
              type="button"
              className="cancel-btn hover-second"
              onClick={() => setShowPeople(false)}
            >
              Cancel
            </button>
          )}

          {!showPeople && selectedPeople.length > 0 && (
            <button
              type="button"
              className="cancel-btn hover-second"
              onClick={removeSelectedPeople}
            >
              Cancel
            </button>
          )}
        </article>
        <AnimatePresence>
          {showPeople && (
            <motion.article
              className="find-people-container"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <input type="text" placeholder="Search people..." />
              {people.slice(0, 5).map((user) => (
                <div className="add-people" key={user.id}>
                  <div>
                    <img
                      src={user.profile_picture_url || "/users/jonas.png"}
                      alt={user.name}
                    />
                    <p>{user.name}</p>
                  </div>
                  <button
                    className="hover"
                    type="button"
                    onClick={() => addPerson(user)}
                  >
                    +
                  </button>
                </div>
              ))}
            </motion.article>
          )}
        </AnimatePresence>
      </section>

      {/* Tags */}
      {!showTags && (
        <section
          className={`add-tags-genre-container ${tags.length === 0 ? "reverse" : ""}`}
        >
          <article>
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
          </article>
          <button
            className="hover-second"
            type="button"
            onClick={() => setShowTags(true)}
          >
            + Add Tags
          </button>
        </section>
      )}

      <AnimatePresence>
        {showTags && (
          <motion.section
            className="tag-genre-container"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <article className="selected-tags-genre-row">
              {tags.length === 0 && <h3>Tags</h3>}

              <div className="selected-tags-genre-left">
                {tags.map((tag) => (
                  <div>
                    <span key={tag} className="tag">
                      #{tag}
                    </span>
                    <button
                      className="close-btn"
                      type="button"
                      onClick={() =>
                        setTags(tags.filter((item) => item !== tag))
                      }
                    >
                      <img src="/icons/close-btn.png" alt="" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                className="hover-second"
                type="button"
                onClick={() => setShowTags(false)}
              >
                {tags.length === 0 ? "Cancel" : "Done"}
              </button>
            </article>

            <input type="text" placeholder="Search tags..." />

            <article>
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
            </article>
          </motion.section>
        )}
      </AnimatePresence>
      <input
        className="create-input"
        type="text"
        placeholder="Write a title..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      {/* Media */}
      <section>
        {!media && (
          <button
            type="button"
            className="media-btn hover-second"
            onClick={() => document.getElementById("media-upload").click()}
          >
            + Add Media
          </button>
        )}

        <input
          type="file"
          id="media-upload"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(event) => {
            const file = event.target.files[0];
            if (file) {
              setMedia(URL.createObjectURL(file));
            }
          }}
        />

        {media && (
          <article className="media-preview">
            <img src={media} alt="preview" />

            <button
              className="remove-media-btn hover"
              type="button"
              onClick={() => {
                setMedia(null);
              }}
            >
              Remove
            </button>
          </article>
        )}
      </section>

      <textarea
        className="input-description create-input"
        placeholder="Write a description..."
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <section
        className={`post-button-section ${!isSubmitting && success ? "success-shown" : ""}`}
      >
        <button className="post-btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? <span className="loader"></span> : "Post"}
        </button>
        {success && (
          <span className="success-message">Note posted successfully!</span>
        )}
      </section>
    </form>
  );
}
