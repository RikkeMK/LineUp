import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import styles from "./top-nav.module.css";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

export default function TopNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCommunityDropdown, setShowCommunityDropdown] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { signOut } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setShowCommunityDropdown(false);
  };

  const toggleCommunityDropdown = (e) => {
    e.preventDefault();
    setShowCommunityDropdown(!showCommunityDropdown);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    closeMenu();
    navigate("/login");
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <nav className={styles.topNav}>
        <div className={styles.navContent}>
          <Link to="/home" className={styles.logo}>
            <img
              src="/icons/lineup-logo-black.png"
              alt="LineUp"
              className={styles.logoImage}
            />
          </Link>

          {/* Desktop Navigation Items */}
          <div className={styles.desktopNav}>
            {/* Home - Opsæt link til Home her */}
            <Link
              to="/"
              className={`${styles.navLink} ${isActive("/") ? styles.active : ""}`}
            >
              Home
            </Link>

            {/* Community Dropdown */}
            <div className={styles.dropdown}>
              <button
                className={`${styles.navLink} ${styles.dropdownToggle}`}
                onClick={toggleCommunityDropdown}
              >
                Community
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {showCommunityDropdown && (
                <div className={styles.dropdownMenu}>
                  {/* Services - Opsæt link til Services her */}
                  <Link
                    to="/services"
                    className={styles.dropdownItem}
                    onClick={() => setShowCommunityDropdown(false)}
                  >
                    Services
                  </Link>
                  {/* Community - Opsæt link til Community her */}
                  <Link
                    to="/community"
                    className={styles.dropdownItem}
                    onClick={() => setShowCommunityDropdown(false)}
                  >
                    Collabs
                  </Link>
                </div>
              )}
            </div>

            {/* Create - Opsæt link til Create her */}
            <Link
              to="/create"
              className={`${styles.navLink} ${isActive("/create") ? styles.active : ""}`}
            >
              Create
            </Link>

            {/* Chats - Opsæt link til Chats her */}
            <Link
              to="/chats"
              className={`${styles.navLink} ${isActive("/chats") ? styles.active : ""}`}
            >
              Chats
            </Link>

            {/* Profile - Opsæt link til Profile her */}
            <Link
              to="/profile"
              className={`${styles.navLink} ${isActive("/profile") ? styles.active : ""}`}
            >
              Profile
            </Link>
          </div>

          <div className={styles.navIcons}>
            <button className={styles.iconButton} aria-label="Search">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>

            <button className={styles.iconButton} aria-label="Notifications">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>

            <button
              className={styles.burgerButton}
              onClick={toggleMenu}
              aria-label="Menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Menu Overlay */}
      {isMenuOpen && (
        <>
          <div className={styles.overlay} onClick={closeMenu} />
          <div className={styles.menuPanel}>
            <div className={styles.menuHeader}>
              <h2 className={styles.menuTitle}>Menu</h2>
              <button
                className={styles.closeButton}
                onClick={closeMenu}
                aria-label="Close menu"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <nav className={styles.menuList}>
              {/* Get Pro lineUp - Opsæt link til Get Pro lineUp her */}
              <Link to="/pro" className={styles.menuItem} onClick={closeMenu}>
                <div className={styles.menuIcon}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <span>Get Pro lineUp</span>
                <svg
                  className={styles.chevron}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>

              {/* Saved - Opsæt link til Saved her */}
              <Link to="/saved" className={styles.menuItem} onClick={closeMenu}>
                <div className={styles.menuIcon}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <span>Saved</span>
                <svg
                  className={styles.chevron}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>

              {/* Insights - Opsæt link til Insights her */}
              <Link
                to="/insights"
                className={styles.menuItem}
                onClick={closeMenu}
              >
                <div className={styles.menuIcon}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
                <span>Insights</span>
                <svg
                  className={styles.chevron}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>

              {/* Invite friends - Opsæt link til Invite friends her */}
              <Link
                to="/invite"
                className={styles.menuItem}
                onClick={closeMenu}
              >
                <div className={styles.menuIcon}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <span>Invite friends</span>
                <svg
                  className={styles.chevron}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>

              {/* Rate the app - Opsæt link til Rate the app her */}
              <Link to="/rate" className={styles.menuItem} onClick={closeMenu}>
                <div className={styles.menuIcon}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <span>Rate the app</span>
                <svg
                  className={styles.chevron}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>

              {/* Settings - Opsæt link til Settings her */}
              <Link
                to="/settings"
                className={styles.menuItem}
                onClick={closeMenu}
              >
                <div className={styles.menuIcon}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v6m0 6v6m6-12h-6m-6 0H1" />
                  </svg>
                </div>
                <span>Settings</span>
                <svg
                  className={styles.chevron}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>

              {/* Help - Opsæt link til Help her */}
              <Link to="/help" className={styles.menuItem} onClick={closeMenu}>
                <div className={styles.menuIcon}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <span>Help</span>
                <svg
                  className={styles.chevron}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>

              {/* Log out - Opsæt link til Log out her */}
              <button className={styles.menuItem} onClick={handleLogout}>
                <div className={styles.menuIcon}>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </div>
                <span>Log out</span>
                <svg
                  className={styles.chevron}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
