export default function Note() {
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

      <input
        className="create-input"
        type="text"
        placeholder="Write a title..."
      />

      <button className="media-btn">+ Add Media</button>

      <textarea
        className="input-description create-input"
        placeholder="Write a description..."
      />

      <div className="post-button-section">
        <button className="post-btn" type="submit">
          Post
        </button>
      </div>
    </form>
  );
}
