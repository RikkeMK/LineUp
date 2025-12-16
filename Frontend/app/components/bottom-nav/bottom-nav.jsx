import { useState } from "react";
import { Link, useLocation } from "react-router";
import styles from "./bottom-nav.module.css";

export default function BottomNav() {
  const [showCommunityMenu, setShowCommunityMenu] = useState(false);
  const location = useLocation();

  const toggleCommunityMenu = () => {
    setShowCommunityMenu(!showCommunityMenu);
  };

  const closeCommunityMenu = () => {
    setShowCommunityMenu(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  // Hide bottom nav on chat thread pages
  const isChatThread = location.pathname.match(/^\/chats\/[^\/]+$/);
  if (isChatThread) {
    return null;
  }

  return (
    <>
      <nav
        className={`${styles.bottomNav} ${showCommunityMenu ? styles.faded : ""}`}
      >
        {/* Home - Opsæt link til Home her */}
        <Link
          to="/home"
          className={`${styles.navItem} ${isActive("/") ? styles.active : ""}`}
          onClick={closeCommunityMenu}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span>Home</span>
        </Link>

        {/* Community - Opens popup */}
        <button
          className={`${styles.navItem} ${styles.communityButton} ${showCommunityMenu ? styles.active : ""}`}
          onClick={toggleCommunityMenu}
        >
          <img
            src="/icons/invite-friends.png"
            alt="Community"
            className={styles.navIcon}
          />
          <span>Community</span>
          {/* genbrug af notifikations badge, muligvis kan der være et plus her for at brugeren kan se at der er flere menu punkter gemt bag? */}
          <span className={styles.badge}>+</span>
        </button>

        {/* Create - Opsæt link til Create her */}
        <Link
          to="/create"
          className={`${styles.navItem} ${styles.createButton} ${isActive("/create") ? styles.active : ""}`}
          onClick={closeCommunityMenu}
        >
          <div className={styles.createIcon}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </div>
          <span>Create</span>
        </Link>

        {/* Chats - Opsæt link til Chats her */}
        <Link
          to="/chats"
          className={`${styles.navItem} ${isActive("/chats") ? styles.active : ""}`}
          onClick={closeCommunityMenu}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span>Chats</span>
          {/* Notification badge hardcoded for nu*/}
          <span className={styles.badge}>2</span>
        </Link>

        {/* Profile - Opsæt link til Profile her */}
        <Link
          to="/profile"
          className={`${styles.navItem} ${isActive("/profile") ? styles.active : ""}`}
          onClick={closeCommunityMenu}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span>Profile</span>
        </Link>
      </nav>

      {/* Community Popup Menu */}
      {showCommunityMenu && (
        <>
          <div className={styles.overlay} onClick={closeCommunityMenu} />
          <div className={styles.communityPopup}>
            {/* Services - Opsæt link til Services her */}
            <Link
              to="/services"
              className={styles.popupItem}
              onClick={closeCommunityMenu}
            >
              <div className={styles.popupIcon}>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 1v6m0 6v6" />
                </svg>
              </div>
              <span>Services</span>
            </Link>

            {/* Collabs - Opsæt link til Collabs her */}
            <Link
              to="/collabs"
              className={styles.popupItem}
              onClick={closeCommunityMenu}
            >
              <div className={styles.popupIcon}>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  <path d="M8 10h.01M12 10h.01M16 10h.01" />
                </svg>
              </div>
              <span>Collabs</span>
            </Link>
          </div>
        </>
      )}
    </>
  );
}
