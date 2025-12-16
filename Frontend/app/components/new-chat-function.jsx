import { useState, useEffect } from "react";
import { apiFetch } from "../lib/apiFetch";
/* import styles from "./new-chat-function.module-kopi.css"; */
import styles from "./new-chat-function.module.css";

export default function NewChatModal({ isOpen, onClose, currentUserId }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (isOpen) {
      fetchUsers();
    }
  }, [isOpen]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await apiFetch(`/api/users`);

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      // Filter out the current user
      const otherUsers = data.filter((user) => user.id !== currentUserId);
      setUsers(otherUsers);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStartChat = async (otherUser) => {
    try {
      // Create a new thread
      const response = await apiFetch(`/api/threads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId1: currentUserId,
          userId2: otherUser.id,
          nameUser1: "Lars", // TODO: Get from current user's profile
          nameUser2: otherUser.name,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create thread");
      }

      const newThread = await response.json();

      // Navigate to the new thread
      window.location.href = `/chats/${newThread.id}`;
      onClose();
    } catch (err) {
      console.error("Error creating thread:", err);
      alert("Failed to start chat");
    }
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>New Message</h2>
          <button className={styles.closeButton} onClick={onClose}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className={styles.searchBox}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
        </div>

        <div className={styles.usersList}>
          {loading ? (
            <div className={styles.loadingState}>Loading users...</div>
          ) : filteredUsers.length === 0 ? (
            <div className={styles.emptyState}>No users found</div>
          ) : (
            filteredUsers.map((user) => (
              <button
                key={user.id}
                className={styles.userItem}
                onClick={() => handleStartChat(user)}
              >
                <div className={styles.userAvatar}>
                  <div className={styles.avatarPlaceholder}>
                    {user.name.charAt(0)}
                  </div>
                </div>
                <div className={styles.userInfo}>
                  <h3>{user.name}</h3>
                  {user.location && <p>{user.location}</p>}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
