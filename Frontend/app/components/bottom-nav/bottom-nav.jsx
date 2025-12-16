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
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <image
              href="/icons/home.png"
              x="0"
              y="0"
              width="24"
              height="24"
              preserveAspectRatio="xMidYMid meet"
            />
          </svg>
          <span>Home</span>
        </Link>

        {/* Community - Opens popup */}
        <button
          className={`${styles.navItem} ${styles.communityButton} ${showCommunityMenu ? styles.active : ""}`}
          onClick={toggleCommunityMenu}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
            className={styles.navIcon}
          >
            <image
              href="/icons/community.svg"
              x="0"
              y="0"
              width="24"
              height="24"
              preserveAspectRatio="xMidYMid meet"
            />
          </svg>
          <span>Community</span>
          {/* genbrug af notifikations badge, muligvis kan der være et plus her for at brugeren kan se at der er flere menu punkter gemt bag? */}
          <span className={styles.badge}>
            <img src="/icons/plus.svg" alt="" />
          </span>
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
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <image
                href="/icons/create.png"
                x="0"
                y="0"
                width="24"
                height="24"
                preserveAspectRatio="xMidYMid meet"
              />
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
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <image
              href="/icons/chats.svg"
              x="0"
              y="0"
              width="24"
              height="24"
              preserveAspectRatio="xMidYMid meet"
            />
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
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <image
              href="/icons/profile.png"
              x="0"
              y="0"
              width="24"
              height="24"
              preserveAspectRatio="xMidYMid meet"
            />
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
                  width="24"
                  height="24"
                  viewBox="0 0 32 32"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  focusable="false"
                >
                  <image
                    href="/icons/services.png"
                    x="0"
                    y="0"
                    width="32"
                    height="32"
                    preserveAspectRatio="xMidYMid meet"
                  />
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
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  focusable="false"
                >
                  <image
                    href="/icons/collabs.svg"
                    x="0"
                    y="0"
                    width="24"
                    height="24"
                    preserveAspectRatio="xMidYMid meet"
                  />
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
