export default function Note() {
  return (
    <div>
      <article className="create-page-nav">
        <p className="active">Note</p>
        <p>Story</p>
        <p>Request</p>
      </article>
      <div className="content">
        <article className="people">
          <div className="user">
            <img src="/users/freja.png" alt="" />
            <p>Freja</p>
          </div>
          <button>+ Add people</button>
        </article>
        <article className="input-section">
          <button>+ Add Tags</button>
          <input type="text" placeholder="Write a title..." />
        </article>
        <article className="input-section">
          <button>+ Add Media</button>
          <input type="text" placeholder="Write a description..." />
        </article>
        <button>Post</button>
      </div>
    </div>
  );
}
