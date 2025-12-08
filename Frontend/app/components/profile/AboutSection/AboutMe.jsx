import "./AboutMe.css";

export default function AboutMe({ musician }) {
  const spotifyImage =
    musician.profile_picture_url ||
    `/users/${musician.first_name.toLowerCase()}.png`;

  return (
    <div className="aboutMeContainer">
      <div className="aboutMe">
        <h4>About Me</h4>
        <div className="aboutMeContent">
          <p>
            {musician.about_me ||
              "This user has not added an about me section yet."}
          </p>
        </div>
      </div>

      <div className="wants">
        <h4>What I am looking for</h4>
        <div className="profilePills aboutMeContent">
          {musician.wants && musician.wants.length > 0 ? (
            musician.wants.map((want, index) => (
              <span key={index} className="pill">
                {want}
              </span>
            ))
          ) : (
            <p>This user has not specified what they are looking for yet.</p>
          )}
        </div>
      </div>

      <div className="genres">
        <h4>Genres</h4>
        <div className="profilePills aboutMeContent">
          {musician.genres && musician.genres.length > 0 ? (
            musician.genres.map((genre, index) => (
              <span key={index} className="pill">
                {genre}
              </span>
            ))
          ) : (
            <p>This user has not specified their genres yet.</p>
          )}
        </div>
      </div>

      <div className="reviews">
        <h4>Reviews</h4>
        <div className="reviewList aboutMeContent">
          <div className="reviewListHeader">
            <div className="reviewRating">
              <svg
                width="17.12"
                height="16.35"
                viewBox="0 0 18 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.78297 1.37725C8.11887 0.540784 9.30301 0.540787 9.63891 1.37726L11.0632 4.92414C11.2063 5.28035 11.5406 5.52324 11.9236 5.5492L15.737 5.80777C16.6363 5.86875 17.0022 6.99494 16.3105 7.57288L13.3774 10.0235C13.0828 10.2697 12.9551 10.6627 13.0488 11.0349L13.9813 14.7416C14.2012 15.6158 13.2432 16.3118 12.4798 15.8325L9.24265 13.8002C8.91755 13.5961 8.50432 13.5961 8.17923 13.8002L4.94211 15.8325C4.1787 16.3118 3.22071 15.6158 3.44062 14.7416L4.37312 11.0349C4.46677 10.6627 4.33908 10.2697 4.04451 10.0235L1.11136 7.57288C0.41963 6.99494 0.785551 5.86875 1.68488 5.80777L5.49831 5.5492C5.88128 5.52324 6.21559 5.28035 6.35863 4.92414L7.78297 1.37725Z"
                  fill="#FFCF70"
                  stroke="#FFCF70"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                width="17.12"
                height="16.35"
                viewBox="0 0 18 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.78297 1.37725C8.11887 0.540784 9.30301 0.540787 9.63891 1.37726L11.0632 4.92414C11.2063 5.28035 11.5406 5.52324 11.9236 5.5492L15.737 5.80777C16.6363 5.86875 17.0022 6.99494 16.3105 7.57288L13.3774 10.0235C13.0828 10.2697 12.9551 10.6627 13.0488 11.0349L13.9813 14.7416C14.2012 15.6158 13.2432 16.3118 12.4798 15.8325L9.24265 13.8002C8.91755 13.5961 8.50432 13.5961 8.17923 13.8002L4.94211 15.8325C4.1787 16.3118 3.22071 15.6158 3.44062 14.7416L4.37312 11.0349C4.46677 10.6627 4.33908 10.2697 4.04451 10.0235L1.11136 7.57288C0.41963 6.99494 0.785551 5.86875 1.68488 5.80777L5.49831 5.5492C5.88128 5.52324 6.21559 5.28035 6.35863 4.92414L7.78297 1.37725Z"
                  fill="#FFCF70"
                  stroke="#FFCF70"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                width="17.12"
                height="16.35"
                viewBox="0 0 18 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.78297 1.37725C8.11887 0.540784 9.30301 0.540787 9.63891 1.37726L11.0632 4.92414C11.2063 5.28035 11.5406 5.52324 11.9236 5.5492L15.737 5.80777C16.6363 5.86875 17.0022 6.99494 16.3105 7.57288L13.3774 10.0235C13.0828 10.2697 12.9551 10.6627 13.0488 11.0349L13.9813 14.7416C14.2012 15.6158 13.2432 16.3118 12.4798 15.8325L9.24265 13.8002C8.91755 13.5961 8.50432 13.5961 8.17923 13.8002L4.94211 15.8325C4.1787 16.3118 3.22071 15.6158 3.44062 14.7416L4.37312 11.0349C4.46677 10.6627 4.33908 10.2697 4.04451 10.0235L1.11136 7.57288C0.41963 6.99494 0.785551 5.86875 1.68488 5.80777L5.49831 5.5492C5.88128 5.52324 6.21559 5.28035 6.35863 4.92414L7.78297 1.37725Z"
                  fill="#FFCF70"
                  stroke="#FFCF70"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                width="17.12"
                height="16.35"
                viewBox="0 0 18 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.78297 1.37725C8.11887 0.540784 9.30301 0.540787 9.63891 1.37726L11.0632 4.92414C11.2063 5.28035 11.5406 5.52324 11.9236 5.5492L15.737 5.80777C16.6363 5.86875 17.0022 6.99494 16.3105 7.57288L13.3774 10.0235C13.0828 10.2697 12.9551 10.6627 13.0488 11.0349L13.9813 14.7416C14.2012 15.6158 13.2432 16.3118 12.4798 15.8325L9.24265 13.8002C8.91755 13.5961 8.50432 13.5961 8.17923 13.8002L4.94211 15.8325C4.1787 16.3118 3.22071 15.6158 3.44062 14.7416L4.37312 11.0349C4.46677 10.6627 4.33908 10.2697 4.04451 10.0235L1.11136 7.57288C0.41963 6.99494 0.785551 5.86875 1.68488 5.80777L5.49831 5.5492C5.88128 5.52324 6.21559 5.28035 6.35863 4.92414L7.78297 1.37725Z"
                  fill="#FFCF70"
                  stroke="#FFCF70"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                width="17.12"
                height="16.35"
                viewBox="0 0 18 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.78297 1.37725C8.11887 0.540784 9.30301 0.540787 9.63891 1.37726L11.0632 4.92414C11.2063 5.28035 11.5406 5.52324 11.9236 5.5492L15.737 5.80777C16.6363 5.86875 17.0022 6.99494 16.3105 7.57288L13.3774 10.0235C13.0828 10.2697 12.9551 10.6627 13.0488 11.0349L13.9813 14.7416C14.2012 15.6158 13.2432 16.3118 12.4798 15.8325L9.24265 13.8002C8.91755 13.5961 8.50432 13.5961 8.17923 13.8002L4.94211 15.8325C4.1787 16.3118 3.22071 15.6158 3.44062 14.7416L4.37312 11.0349C4.46677 10.6627 4.33908 10.2697 4.04451 10.0235L1.11136 7.57288C0.41963 6.99494 0.785551 5.86875 1.68488 5.80777L5.49831 5.5492C5.88128 5.52324 6.21559 5.28035 6.35863 4.92414L7.78297 1.37725Z"
                  fill="#DADADA"
                  stroke="#DADADA"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p>36 reviews</p>
          </div>
          <div className="reviewItem">
            <p>
              "Freja's music feels like a late-night conversation you didn't
              know you needed — tender, nostalgic, and full of quiet strength.
              Her sound drifts somewhere between dream and reality, and you
              can’t help but get lost in it.” – Anna
            </p>
          </div>
          <p className="seeMoreText">See more</p>
        </div>
      </div>

      <div className="soMe">
        <h4>Social Media</h4>
        <div className="soMeIcons aboutMeContent">
          <img src="/icons/instagram.png" alt="Instagram logo" />
          <img src="/icons/x.png" alt="X logo" />
          <img src="/icons/youtube.png" alt="YouTube logo" />
          <img src="/icons/tiktok.png" alt="TikTok logo" />
          <img src="/icons/facebook.png" alt="Facebook logo" />
        </div>
      </div>

      <div className="artists">
        <h4>Artists I like</h4>
        <div className="artistList aboutMeContent">
          <div className="artistIcons">
            <img src="/artists/hayley-williams.png" alt="Hayley Williams" />
            <img src="/artists/linkin-park.png" alt="Linkin Park" />
            <img src="/artists/masked-artist.png" alt="Masked Artist" />
            <div className="seeAllButton">+5</div>
          </div>
          <p className="seeAllText">See all</p>
        </div>
      </div>

      <div className="myMusic">
        <h4>My Music</h4>
        <div className="spotifyPlaylist aboutMeContent">
          <div className="spotifyHeader">
            <div className="playlistCover">
              <img
                src={spotifyImage}
                alt={`${musician.first_name} ${musician.last_name} Spotify playlist`}
              />
              <img
                className="pauseButton"
                src="/icons/pause-button.png"
                alt="Pause button"
              />
            </div>

            <div className="playlistInfo">
              <div>
                <div className="spotifyTrackInfo">
                  <div>
                    {" "}
                    <p>Roses</p>
                    <img
                      className="spotify"
                      src="/icons/spotify.png"
                      alt="Spotify logo"
                    />
                  </div>

                  <p>
                    {musician.first_name} {musician.last_name}
                  </p>
                </div>

                <div className="spotifyTrackControls">
                  <img src="/icons/previous.png" alt="Previous track button" />
                  <div className="spotifyProgressBar">
                    <div className="spotifyProgress">
                      <div className="spotifyThumb"></div>
                    </div>
                  </div>
                  <img src="/icons/next.png" alt="Next track button" />
                  <p className="spotifyTrackTime">-2:30</p>
                  <img src="/icons/connect.png" alt="Connect button" />
                </div>
              </div>
            </div>
          </div>
          <div className="spotifyTracks">
            <div className="spotifyTrack">
              <p>1</p>
              <p className="spotifyTrackTitle">Slate-Coloured Storm</p>
              <p>2:02</p>
            </div>
            <div className="spotifyTrack">
              <p>2</p>
              <p className="spotifyTrackTitle">Bound Universe</p>
              <p>5:51</p>
            </div>
            <div className="spotifyTrack">
              <p>3</p>
              <p className="spotifyTrackTitle">Half Light of Dawn</p>
              <p>1:34</p>
            </div>
            <div className="spotifyTrack">
              <p>4</p>
              <p className="spotifyTrackTitle">House on the River</p>
              <p>6:32</p>
            </div>
          </div>
        </div>
      </div>

      <div className="videos">
        <h4>Videos</h4>
        <div className="videoList aboutMeContent">
          <div className="videoItem">
            <img src="/post-videos/outside-concert.png" alt="Outside concert" />
            <div className="videoOverlay"></div>
            <img src="/icons/play-button.png" alt="Play button" />
          </div>
          <div className="videoItem">
            <img src="/post-videos/inside-concert.png" alt="Inside concert" />
            <div className="videoOverlay"></div>
            <img src="/icons/play-button.png" alt="Play button" />
          </div>
        </div>
      </div>

      <div className="pastCollabs">
        <h4>Past Collaborations</h4>
        <div className="collabList aboutMeContent">
          <div className="collabItem">
            <img src="/users/victorCollab.png" alt="Victor Collaboration" />
            <img
              src="/users/michalinaCollab.png"
              alt="Michalina Collaboration"
            />
            <img src="/users/felipeCollab.png" alt="Felipe Collaboration" />
            <div className="seeAllButton">+14</div>
          </div>
          <p className="seeAllText">See all</p>
        </div>
      </div>

      {/* Questions + Ask me a question input */}
      <div className="questions">
        <h4>Questions</h4>
        <div className="questionList aboutMeContent">
          <div className="questionItem">
            <p className="question">
              What do you do when you’re not making music?
            </p>
            <p className="answer">
              Skate / Read / Cook / Scroll TikTok for ‘inspiration’ 😂
            </p>
          </div>
          <div className="questionItem">
            <p className="question">What’s your go-to comfort song? </p>
            <p className="answer">“Good News” – Mac Miller </p>
          </div>
          <div className="questionItem">
            <p className="question">Hidden talent? </p>
            <p className="answer">Make a mean grilled cheese </p>
          </div>
          <div className="questionItem">
            <p className="question">Biggest musical influence? </p>
            <p className="answer">My grandma’s vinyl collection </p>
          </div>
          <div className="questionItem">
            <p className="question">One thing on your bucket list? </p>
            <p className="answer">Play a rooftop show </p>
          </div>
        </div>
      </div>
      <div className="askQuestion">
        <h2>Ask me a question</h2>
        <div className="askQuestionInputWrapper">
          <input type="text" placeholder="Type your question here..." />
          <div className="sendButton">
            {" "}
            <img className="sendIcon" src="/icons/send.svg" alt="Send" />
          </div>
        </div>
      </div>
    </div>
  );
}
