import "./ProfileCard.css";

// skal nok ændres til { userId }
export default function ProfileCard({ userId = "freja" }) {
  // skal hentes fra databasen?
  const profileImage = `/users/${userId}.png`;

  return (
    <div className="profileCard">
      <div className="profileCardOptions">
        {" "}
        <img src="./public/icons/three-dots.png" alt="options menu" />
      </div>
      <div className="profileCardHeader">
        <div className="profileCardConnections">
          <h4>320</h4> {/* Skal det være hardcoded? */}
          <p>Connections</p>
        </div>
        <div className="profileCardImage">
          {" "}
          {/* profile_picture_url */}
          <img src={profileImage} alt={`${userId} profile image`} />
        </div>
        <div className="profileCardNotes">
          {" "}
          <h4>512</h4> {/* Skal det være hardcoded? */}
          <p>Notes</p>
        </div>
      </div>
      <div className="profileCardUser">
        <div className="profileCardName">
          {/* first_name last_name */}
          <h4>{userId}</h4>
          <img src="/icons/verified-badge.png" alt="verified badge" />
        </div>
        <div className="profileCardBio">
          {/* profile_bio */}
          <p>Singer-songwriter, guitarist</p>
        </div>
      </div>

      <div className="profileCardButtons">
        {/* Kan muligvis laves til sit eget component, så de kan genbruges med en anden tekst */}
        <button className="profileCardButton">Edit profile</button>
        <button className="profileCardButton">Share profile</button>
      </div>
    </div>
  );
}
