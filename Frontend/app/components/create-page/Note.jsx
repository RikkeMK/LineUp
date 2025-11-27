export default function Note() {
  return (
    <div>
      {/* <article className="create-page-nav">
        <p className="active">Note</p>
        <p>Story</p>
        <p>Request</p>
      </article> */}
      <form className="content">
        <article className="people">
          <div className="user">
            <img src="/users/freja.png" alt="" />
            <p>Freja</p>
          </div>
          <button className="people-btn">+ Add people</button>
        </article>
        <button>+ Add Tags</button>
        <input type="text" placeholder="Write a title..." />
        <button className="media-btn">+ Add Media</button>
        <textarea
          className="input-description"
          type="text"
          placeholder="Write a description..."
        />
        <div className="post-button-section">
          <button className="post-btn">Post</button>
        </div>
      </form>
    </div>
  );
}
