import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../../supabaseClient";
import "./ProfileCard.css";

export default function ProfileCard({ musician, notAMusician, userId }) {
  const navigate = useNavigate();
  const [isDesktop, setIsDesktop] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [notesCount, setNotesCount] = useState(0);

  // Determine which profile to use
  const profile = musician || notAMusician;
  const isMusician = !!musician;

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    let isActive = true;

    const fetchNotesCount = async () => {
      if (!userId) {
        setNotesCount(0);
        return;
      }

      const { count, error } = await supabase
        .from("notes")
        .select("id", { count: "exact", head: true })
        .eq("user_id", userId);

      if (!isActive) return;

      if (error) {
        console.error("Error fetching notes count:", error);
        setNotesCount(0);
        return;
      }

      setNotesCount(count ?? 0);
    };

    fetchNotesCount();

    return () => {
      isActive = false;
    };
  }, [userId]);

  // Get display name
  const displayName = isMusician
    ? `${profile.first_name} ${profile.last_name}`
    : profile.company_name;

  // Fallback to default image if profile_image_url is null
  const profileImage =
    profile.profile_picture_url ||
    profile.profile_image ||
    (isMusician
      ? `/users/${profile.first_name.toLowerCase()}.png`
      : "/icons/company-placeholder.png");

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
                <img src="/icons/savedProfile.svg" alt="saved profile" />
                Saved
              </button>
              <div className="optionsDivider"></div>
              <button type="button" className="optionsItem" role="menuitem">
                <img src="/icons/archived.svg" alt="archived profile" />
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
            <img src={profileImage} alt={`${displayName} profile image`} />
          </div>
          <div className="profileCardNotes">
            <h4>{notesCount}</h4>
            <p>Notes</p>
          </div>
        </div>
        <div className="profileCardUser">
          <div className="profileCardName">
            <h4>{displayName}</h4>
            <img src="/icons/verified-badge.png" alt="verified badge" />
          </div>
          <div className="profileCardBio">
            <p>{profile.biography || profile.bio}</p>
          </div>
        </div>
        <div className="profileCardButtons">
          <button
            className="profileCardButton"
            onClick={() => navigate("/edit-profile")}
          >
            Edit profile
          </button>
          <button className="profileCardButton">Share profile</button>
        </div>
      </div>
    );
  }

  // Desktop version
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
              <img src="/icons/savedProfile.svg" alt="saved profile" />
              Saved
            </button>
            <div className="optionsDivider"></div>
            <button type="button" className="optionsItem" role="menuitem">
              <img src="/icons/archived.svg" alt="archived profile" />
              Archived
            </button>
          </div>
        )}
      </div>
      {/* Customize desktop layout here */}
      <div className="profileCardLeft">
        <div className="profileCardUser">
          <div className="profileCardImage">
            <img src={profileImage} alt={`${displayName} profile image`} />
          </div>
          <div className="profileCardStats">
            <div className="profileCardConnections">
              <h4>320</h4>
              <p>Connections</p>
            </div>
            <div className="profileCardNotes">
              <h4>{notesCount}</h4>
              <p>Notes</p>
            </div>
          </div>
          <div className="profileCardButtons">
            <button
              className="profileCardButton"
              onClick={() => navigate("/edit-profile")}
            >
              Edit profile
            </button>
            <button className="profileCardButton">Share profile</button>
          </div>
        </div>

        <div className="profileCardUserInfo">
          <div className="profileCardUserHeader">
            <div className="profileCardName">
              <strong>{displayName}</strong>
              <img src="/icons/verified-badge.png" alt="verified badge" />
            </div>
            <div className="profileCardBio">
              <p>{profile.biography || profile.bio}</p>
            </div>
          </div>

          <div className="profileCardAbout">
            <p>{profile.about_me}</p>
          </div>
        </div>
      </div>

      <div className="profileCardRight">
        <div className="profileCardRightTop">
          <div className="profileCardWants">
            <h4>What I am looking for</h4>
            <div className="profileCardPills profilePills">
              {profile.wants &&
                profile.wants.map((want, index) => (
                  <span key={index} className="pill">
                    {want}
                  </span>
                ))}
            </div>
          </div>
          <div className="profileCardGenres">
            <h4>Genres</h4>
            <div className="profileCardPills profilePills">
              {profile.genres &&
                profile.genres.map((genre, index) => (
                  <span key={index} className="pill">
                    {genre}
                  </span>
                ))}
            </div>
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
