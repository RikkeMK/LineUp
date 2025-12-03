import { useState, useEffect } from "react";
import "./ProfileCard.css";

export default function ProfileCard({ musician }) {
  const [isDesktop, setIsDesktop] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Fallback to default image if profile_picture_url is null
  const profileImage =
    musician.profile_picture_url ||
    `/users/${musician.first_name.toLowerCase()}.png`;

  // Mobile version
  if (!isDesktop) {
    return (
      <div className="profileCard">
        <div className="profileCardOptions">
          <button
            type="button"
            className="optionsTrigger"
            aria-haspopup="menu"
            aria-expanded={optionsOpen}
            onClick={() => setOptionsOpen((v) => !v)}
          >
            <img src="/icons/three-dots.png" alt="options menu" />
          </button>
          {optionsOpen && (
            <div className="optionsMenu" role="menu">
              <button type="button" className="optionsItem" role="menuitem">
                <img src="/icons/saved.png" alt="" />
                Saved
              </button>
              <div className="optionsDivider"></div>
              <button type="button" className="optionsItem" role="menuitem">
                <img src="/icons/hourglass.png" alt="" />
                Archived
              </button>
            </div>
          )}
        </div>
        <div className="profileCardHeader">
          <div className="profileCardConnections">
            <h4>320</h4>
            <p>Connections</p>
          </div>
          <div className="profileCardImage">
            <img
              src={profileImage}
              alt={`${musician.first_name} ${musician.last_name} profile image`}
            />
          </div>
          <div className="profileCardNotes">
            <h4>512</h4>
            <p>Notes</p>
          </div>
        </div>
        <div className="profileCardUser">
          <div className="profileCardName">
            <h4>
              {musician.first_name} {musician.last_name}
            </h4>
            <img src="/icons/verified-badge.png" alt="verified badge" />
          </div>
          <div className="profileCardBio">
            <p>{musician.biography}</p>
          </div>
        </div>
        <div className="profileCardButtons">
          <button className="profileCardButton">Edit profile</button>
          <button className="profileCardButton">Share profile</button>
        </div>
      </div>
    );
  }

  // Desktop version - customize this structure as needed
  return (
    <div className="profileCard profileCard--desktop">
      <div className="profileCardOptions">
        <button
          type="button"
          className="optionsTrigger"
          aria-haspopup="menu"
          aria-expanded={optionsOpen}
          onClick={() => setOptionsOpen((v) => !v)}
        >
          <img src="/icons/three-dots.png" alt="options menu" />
        </button>
        {optionsOpen && (
          <div className="optionsMenu" role="menu">
            <button type="button" className="optionsItem" role="menuitem">
              <img src="/icons/saved.png" alt="" />
              Saved
            </button>
            <div className="optionsDivider"></div>
            <button type="button" className="optionsItem" role="menuitem">
              <img src="/icons/hourglass.png" alt="" />
              Archived
            </button>
          </div>
        )}
      </div>
      {/* Customize desktop layout here */}
      <div className="profileCardLeft">
        <div className="profileCardImage">
          <img
            src={profileImage}
            alt={`${musician.first_name} ${musician.last_name} profile image`}
          />
        </div>
        <div className="profileCardButtons">
          <button className="profileCardButton">Edit profile</button>
          <button className="profileCardButton">Share profile</button>
        </div>
      </div>

      <div className="profileCardUser">
        <div className="profileCardUserHeader">
          <div className="profileCardName">
            <h4>
              {musician.first_name} {musician.last_name}
            </h4>
            <img src="/icons/verified-badge.png" alt="verified badge" />
          </div>
          <div className="profileCardBio">
            <p>{musician.biography}</p>
          </div>
        </div>

        <div className="profileCardAbout">
          <p>{musician.about_me}</p>
        </div>
      </div>
      {/* Antal connections og notes kommer senere */}
      {/* <div className="profileCardStats">
        <div className="profileCardConnections">
          <h4>320</h4>
          <p>Connections</p>
        </div>
        <div className="profileCardNotes">
          <h4>512</h4>
          <p>Notes</p>
        </div>
      </div> */}
      <div className="profileCardRight">
        <div className="profileCardWants">
          <h4>What I am looking for</h4>
          <div className="profileCardPills">
            {musician.wants &&
              musician.wants.map((want, index) => (
                <span key={index} className="pill">
                  {want}
                </span>
              ))}
          </div>
        </div>
        <div className="profileCardGenres">
          <h4>Genres</h4>
          <div className="profileCardPills">
            {musician.genres &&
              musician.genres.map((genre, index) => (
                <span key={index} className="pill">
                  {genre}
                </span>
              ))}
          </div>
        </div>
        <div className="profileCardSoMe">
          <img src="/icons/instagram.png" alt="Instagram logo" />
          <img src="/icons/x.png" alt="X logo" />
          <img src="/icons/youtube.png" alt="YouTube logo" />
          <img src="/icons/tiktok.png" alt="TikTok logo" />
          <img src="/icons/facebook.png" alt="Facebook logo" />
        </div>
      </div>
    </div>
  );
}
