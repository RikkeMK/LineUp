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
    <div className="storiesContainer">
      <div className="storiesList">
        {stories.map((story) => (
          <div key={story.id} className="storyCard">
            <div className={`storyAvatar ${story.hasStory ? "hasStory" : ""}`}>
              <img src={story.avatar} alt={story.username} />
            </div>
            <p className="storyUsername">{story.username}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
