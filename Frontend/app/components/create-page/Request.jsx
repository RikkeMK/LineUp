import { useState } from "react";

export default function Request() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [genres, setGenre] = useState([]);
  const [media, setMedia] = useState(null);
  const [location, setLocation] = useState("");
  const [paid_opp, setPaidOpp] = useState(null);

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
        <article className="people-container">
          <div>
            <div className="user">
              <img src="/users/freja.png" alt="" />
              <p>Freja</p>
            </div>
            <button className="people-btn">+ Add people</button>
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
          type="text"
          placeholder="Write a description..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <button>+ Add genres</button>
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
