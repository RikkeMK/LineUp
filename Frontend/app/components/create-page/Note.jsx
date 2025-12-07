import { useState } from "react";

export default function Note() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [people, setPeople] = useState([]);
  const [tags, setTags] = useState([]);
  const [media, setMedia] = useState(null);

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
    "saxophone",
    "keys",
  ];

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
      <article className="people-container">
        <div className="user">
          <img src="/users/freja.png" alt="" />
          <p>Freja</p>
        </div>
        <button className="people-btn">+ Add people</button>
      </article>

      <button>+ Add Tags</button>
      <article className="tag-container">
        <div>
          <span>#question</span>
          <button>Done</button>
        </div>
        <input type="text" placeholder="Search tags..." />
        <div>
          <span>#question</span>
          <span>#concert</span>
          <span>#equipment</span>
        </div>
      </article>

      <input
        className="create-input"
        type="text"
        placeholder="Write a title..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <button className="media-btn">+ Add Media</button>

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
