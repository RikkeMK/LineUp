import "./stories.css";

/* Here I hard code an array of data, consisting of a unique id, a username, and a picture as an avatar */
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
      {/* I make the list of stories a `ul` for semantic purposes, since it's technically a list, just not visually */}
      <ul className="storiesList">
        {/* I then map each of the elements of the array */}
        {stories.map((story) => (
          /* Then i bind the id of the element to the key of the `li`, so react can see which items have changed, for state management purposes. This is not relevant since i have hardcoded data, but it would be relevant if i'm working with a dynamic database */
          <li key={story.id}>
            {/* I then wrap the image of the avatar and the username inside a button element, also for semantic purposes */}
            <button
              className="storyCard"
              aria-label={`View ${story.username}'s story`}
            >
              <div className="storyAvatar">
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
