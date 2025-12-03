export default function Request() {
  return (
    <div>
      <p>Hej</p>
      <form className="create-page-form" onSubmit={handleSubmit}>
        <article className="people-container">
          <div className="user">
            <img src="/users/freja.png" alt="" />
            <p>Freja</p>
          </div>
          <button className="people-btn">+ Add people</button>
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
