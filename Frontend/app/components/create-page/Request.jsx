export default function Request() {
  return (
    <div>
      {/* <article className="create-page-nav">
        <p>Note</p>
        <p>Story</p>
        <p className="active">Request</p>
      </article> */}
      <form className="content">
        <article className="people">
          <div className="user">
            <img src="/users/freja.png" alt="" />
            <p>Freja</p>
          </div>
          <button className="people-btn">+ Add people</button>
        </article>
        <input type="text" placeholder="Write a title..." />
        <button className="media-btn">+ Add Media</button>
        <textarea
          className="input-description"
          type="text"
          placeholder="Write a description..."
        />
        <button>+ Add genres</button>
        <input type="text" placeholder="Add location" />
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
