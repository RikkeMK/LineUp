import { useState } from "react";

export default function Request() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  // const [people, setPeople] = useState([]);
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
          // people,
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
      {/* <article className="create-page-nav">
        <p>Note</p>
        <p>Story</p>
        <p className="active">Request</p>
      </article> */}
      <form className="content" onSubmit={handleSubmit}>
        <article className="people">
          <div className="user">
            <img src="/users/freja.png" alt="" />
            <p>Freja</p>
          </div>
          <button className="people-btn">+ Add people</button>
        </article>
        <input
          type="text"
          placeholder="Write a title..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <button className="media-btn">+ Add Media</button>
        <textarea
          className="input-description"
          type="text"
          placeholder="Write a description..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <button>+ Add genres</button>
        <input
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
