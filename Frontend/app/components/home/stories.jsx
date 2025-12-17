import "./stories.css";

export default function Stories() {
  const stories = [
    {
      id: 1,
      username: "Michalina Obrycka",
      avatar: "/users/michalina.png",
    },
    {
      id: 2,
      username: "Lina Kozyrieva",
      avatar: "/users/lina.png",
    },
    {
      id: 3,
      username: "Sveta Borisova",
      avatar: "/users/sveta.png",
    },
    {
      id: 4,
      username: "Victor Cretu",
      avatar: "/users/victor.png",
    },
    {
      id: 5,
      username: "Jonas Jacobsen",
      avatar: "/users/jonas.png",
    },
    {
      id: 6,
      username: "Peter Larsen",
      avatar: "/users/peter.png",
    },
    {
      id: 7,
      username: "Felipe Gonzalez",
      avatar: "/users/felipe.png",
    },
  ];

  return (
    <section className="storiesContainer" aria-label="Stories">
      <ul className="storiesList">
        {stories.map((story) => (
          <li key={story.id}>
            <button
              className="storyCard"
              aria-label={`View ${story.username}'s story`}
            >
              <div
                className={`storyAvatar ${story.hasStory ? "hasStory" : ""}`}
              >
                <img
                  src={story.avatar}
                  alt={`${story.username}'s profile picture`}
                />
              </div>
              <span className="storyUsername">{story.username}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
