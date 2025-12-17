import { Link, Outlet, useParams } from "react-router";
import { useState, useEffect } from "react";
import styles from "./chats.module.css";
import layoutStyles from "./chats.layout.module.css";
import { apiFetch } from "../../lib/apiFetch";
import NewChatFunction from "../../components/new-chat-function.jsx";
import { requireAuth } from "../../lib/authLoader";

//again, not sure if we need this, but leaving for now
import { useAuth } from "../../context/AuthContext";

export async function clientLoader() {
  await requireAuth();
  return null;
}

export function meta() {
  return [
    { title: "Messages" },
    {
      name: "description",
      content: "Chat with other musicians and collaborators",
    },
  ];
}

export default function Chats() {
  const [activeTab, setActiveTab] = useState("chats");
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const params = useParams();
  const { user } = useAuth();

  const currentUserId = user?.id || "11111111-1111-1111-1111-111111111111"; // Fallback to Lars for testing

  useEffect(() => {
    if (currentUserId) {
      fetchThreads();
    }
  }, [currentUserId]);

  const fetchThreads = async () => {
    try {
      setLoading(true);
      const response = await apiFetch(`/api/threads/${currentUserId}`);

      if (!response.ok) {
        throw new Error("Failed to fetch threads");
      }

      const data = await response.json();

      const transformedChats = data.map((thread) => ({
        id: thread.id,
        name: thread.other_user_name || "Unknown User",
        lastMessage: thread.last_message || "No messages yet",
        timestamp: thread.last_message_time
          ? new Date(thread.last_message_time).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            })
          : "",
        profilePic: null,
      }));

      setChats(transformedChats);
      setError(null);
    } catch (err) {
      console.error("Error fetching threads:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={layoutStyles.chatsLayout}>
      <div
        className={`${styles.messagesContainer} ${params?.threadId ? styles.hideOnMobile : ""}`}
      >
        <header className={styles.messagesHeader}>
          <h1>Messages</h1>
          <div className={styles.messagesActions}>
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
            <button
              className={styles.iconButton}
              aria-label="New message"
              onClick={() => setShowNewChatModal(true)}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>
        </header>

        <div className={styles.messagesTabs}>
          <button
            className={`${styles.tab} ${activeTab === "chats" ? styles.active : ""}`}
            onClick={() => setActiveTab("chats")}
          >
            Chats
          </button>
          <button
            className={`${styles.tab} ${activeTab === "groups" ? styles.active : ""}`}
            onClick={() => setActiveTab("groups")}
          >
            Groups
          </button>
        </div>

        <div className={styles.chatList}>
          {activeTab === "chats" ? (
            loading ? (
              <div className={styles.emptyState}>
                <p>Loading chats...</p>
              </div>
            ) : error ? (
              <div className={styles.emptyState}>
                <p>Error: {error}</p>
              </div>
            ) : chats.length === 0 ? (
              <div className={styles.emptyState}>
                <p>No chats yet</p>
              </div>
            ) : (
              chats.map((chat) => (
                <Link
                  key={chat.id}
                  to={`/chats/${chat.id}`}
                  className={`${styles.chatItem} ${params.threadId === chat.id ? styles.active : ""}`}
                >
                  <div className={styles.chatAvatar}>
                    {chat.profilePic ? (
                      <img src={chat.profilePic} alt={chat.name} />
                    ) : (
                      <div className={styles.avatarPlaceholder}>
                        {chat.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className={styles.chatContent}>
                    <div className={styles.chatHeader}>
                      <h3 className={styles.chatName}>{chat.name}</h3>
                      <span className={styles.chatTimestamp}>
                        {chat.timestamp}
                      </span>
                    </div>
                    <p className={styles.chatPreview}>{chat.lastMessage}</p>
                  </div>
                </Link>
              ))
            )
          ) : (
            <div className={styles.emptyState}>
              <p>No groups yet</p>
            </div>
          )}
        </div>
      </div>
      {params?.threadId ? (
        <Outlet />
      ) : (
        <div className={styles.emptyThreadView}>
          <p>Select a conversation to start messaging</p>
        </div>
      )}
      <NewChatFunction
        isOpen={showNewChatModal}
        onClose={() => setShowNewChatModal(false)}
        currentUserId={currentUserId}
      />
    </div>
  );
}
