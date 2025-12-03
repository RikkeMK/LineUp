import "./AboutMe.css";

export default function AboutMe({ musician }) {
  const spotifyImage =
    musician.profile_picture_url ||
    `/users/${musician.first_name.toLowerCase()}.png`;

  return (
    <div className="aboutMeContainer">
      <div className="aboutMe">
        <h2>About Me</h2>
        <div className="aboutMeContent">
          <p>
            {musician.about_me ||
              "This user has not added an about me section yet."}
          </p>
        </div>
      </div>

      <div className="wants">
        <h2>What I am looking for</h2>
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
        <h2>Genres</h2>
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

      {/* Reviews? */}

      <div className="soMe">
        <h2>Social Media</h2>
        <div className="soMeIcons aboutMeContent">
          <img src="/icons/instagram.png" alt="Instagram logo" />
          <img src="/icons/x.png" alt="X logo" />
          <img src="/icons/youtube.png" alt="YouTube logo" />
          <img src="/icons/tiktok.png" alt="TikTok logo" />
          <img src="/icons/facebook.png" alt="Facebook logo" />
        </div>
      </div>

      <div className="artists">
        <h2>Artists I like</h2>
        <div className="artistList aboutMeContent">
          <div className="artistIcons">
            <img src="/artists/hayley-williams.png" alt="Hayley Williams" />
            <img src="/artists/linkin-park.png" alt="Linkin Park" />
            <img src="/artists/masked-artist.png" alt="Masked Artist" />
            <div className="seeAllButton">+5</div>
          </div>
          <p>See all</p>
        </div>
      </div>

      <div className="myMusic">
        <h2>My Music</h2>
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
        <h2>Videos</h2>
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
        <h2>Past Collaborations</h2>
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
          <p>See all</p>
        </div>
      </div>

      {/* Questions + Ask me a question input */}
    </div>
  );
}
