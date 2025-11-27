import { Link, Outlet, useParams } from "react-router";
import { useState } from "react";
import styles from "./chats.module.css";
import layoutStyles from "./chats.layout.module.css";

export function meta() {
  return [
    { title: "Messages - Jumron Web" },
    { name: "description", content: "Chat with other musicians and collaborators" },
  ];
}

// Mock data - will be replaced with API calls
const mockChats = [
  {
    id: "1",
    name: "Jonas Jacobsen",
    lastMessage: "perfect. I'll layer some gui...",
    timestamp: "22:34",
    profilePic: null,
  },
  {
    id: "2",
    name: "LunaVisuals",
    lastMessage: "absolutely, i can do that fo...",
    timestamp: "20:11",
    profilePic: null,
  },
  {
    id: "3",
    name: "Lina Kozyrieva",
    lastMessage: "Hey, I'm interested in joini...",
    timestamp: "18:23",
    profilePic: null,
  },
  {
    id: "4",
    name: "Victor Cretu",
    lastMessage: "You: Thank you for your fee...",
    timestamp: "10:23",
    profilePic: null,
  },
  {
    id: "5",
    name: "Sveta Borisova",
    lastMessage: "Sounds like a plan!",
    timestamp: "08:14",
    profilePic: null,
  },
];

export default function Chats() {
  const [activeTab, setActiveTab] = useState("chats");
  const params = useParams();

  return (
    <div className={layoutStyles.chatsLayout}>
      <div className={`${styles.messagesContainer} ${params?.threadId ? styles.hideOnMobile : ''}`}>
        <header className={styles.messagesHeader}>
          <h1>Messages</h1>
          <div className={styles.messagesActions}>
            <button className={styles.iconButton} aria-label="Search">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            <button className={styles.iconButton} aria-label="New message">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14"/>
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
            mockChats.map((chat) => (
              <Link
                key={chat.id}
                to={`/chats/${chat.id}`}
                className={`${styles.chatItem} ${params.threadId === chat.id ? styles.active : ''}`}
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
                    <span className={styles.chatTimestamp}>{chat.timestamp}</span>
                  </div>
                  <p className={styles.chatPreview}>{chat.lastMessage}</p>
                </div>
              </Link>
            ))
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
    </div>
  );
}
