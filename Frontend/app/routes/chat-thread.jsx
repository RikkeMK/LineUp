import { Link, useParams } from "react-router";
import { useState, useRef, useEffect } from "react";
import styles from "./chat-thread.module.css";

export function meta({ params }) {
  return [
    { title: "Chat - Jumron Web" },
    { name: "description", content: "Conversation" },
  ];
}

// Mock data - will be replaced with API calls
const mockThreads = {
  "1": {
    name: "Jonas Jacobsen",
    profilePic: null,
    messages: [
      {
        id: "m1",
        content: "we def gotta record that version",
        sender: "other",
        timestamp: "3:10 PM",
      },
      {
        id: "m2",
        content: "the one after the second chorus",
        sender: "other",
        timestamp: "3:10 PM",
      },
      {
        id: "m3",
        content: "yep! I'll clean up the synth line tonight and send you the file",
        sender: "me",
        timestamp: "3:12 PM",
      },
      {
        id: "m4",
        content: "perfect. I'll layer some guitar over it and see if we can make it a full track",
        sender: "other",
        timestamp: "3:14 PM",
        unreadDivider: true,
      },
    ],
  },
};

export default function ChatThread() {
  const { threadId } = useParams();
  const [message, setMessage] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const messagesEndRef = useRef(null);
  const menuRef = useRef(null);
  const attachMenuRef = useRef(null);
  
  const thread = mockThreads[threadId] || {
    name: "Unknown",
    profilePic: null,
    messages: [],
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [thread.messages]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
      if (attachMenuRef.current && !attachMenuRef.current.contains(event.target)) {
        setShowAttachMenu(false);
      }
    };

    if (showMenu || showAttachMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu, showAttachMenu]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      // TODO: Send message to API
      console.log("Sending message:", message);
      setMessage("");
    }
  };

  return (
    <div className={styles.chatThreadContainer}>
      <header className={styles.chatThreadHeader}>
        <Link to="/chats" className={styles.backButton}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </Link>
        <div className={styles.chatThreadInfo}>
          <div className={styles.threadAvatar}>
            {thread.profilePic ? (
              <img src={thread.profilePic} alt={thread.name} />
            ) : (
              <div className={styles.threadAvatarPlaceholder}>
                {thread.name.charAt(0)}
              </div>
            )}
          </div>
          <h2 className={styles.threadName}>{thread.name}</h2>
        </div>
        <div className={styles.menuWrapper} ref={menuRef}>
          <button 
            className={styles.menuButton} 
            aria-label="More options"
            onClick={() => setShowMenu(!showMenu)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="5" r="2"/>
              <circle cx="12" cy="12" r="2"/>
              <circle cx="12" cy="19" r="2"/>
            </svg>
          </button>
          {showMenu && (
            <div className={styles.profileActionsMenu}>
              <button className={styles.menuItem} onClick={() => {
                console.log("Go to profile");
                setShowMenu(false);
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="4"/>
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6"/>
                </svg>
                <span>Go to profile</span>
              </button>
              <button className={styles.menuItem} onClick={() => {
                console.log("Block user");
                setShowMenu(false);
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
                </svg>
                <span>Block user</span>
              </button>
              <button className={styles.menuItem} onClick={() => {
                console.log("Report user");
                setShowMenu(false);
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span>Report user</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <div className={styles.messagesArea}>
        {thread.messages.map((msg, index) => (
          <div key={msg.id}>
            {msg.unreadDivider && (
              <div className={styles.unreadDivider}>
                <span>Unread messages</span>
              </div>
            )}
            <div className={`${styles.message} ${msg.sender === "me" ? styles.sent : styles.received}`}>
              {msg.sender === "other" && (
                <div className={styles.messageAvatar}>
                  {thread.profilePic ? (
                    <img src={thread.profilePic} alt={thread.name} />
                  ) : (
                    <div className={styles.messageAvatarPlaceholder}>
                      {thread.name.charAt(0)}
                    </div>
                  )}
                </div>
              )}
              <div className="message-bubble">
                <p>{msg.content}</p>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form className={styles.messageInputArea} onSubmit={handleSendMessage}>
        <div className={styles.attachWrapper} ref={attachMenuRef}>
          <button 
            type="button" 
            className={styles.attachButton} 
            aria-label="Attach file"
            onClick={() => setShowAttachMenu(!showAttachMenu)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </button>
          {showAttachMenu && (
            <div className={styles.attachMenu}>
              <button className={styles.menuItem} onClick={() => {
                console.log("Attach picture");
                setShowAttachMenu(false);
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="m21 15-5-5L5 21"/>
                </svg>
                <span>Attach a picture</span>
              </button>
              <button className={styles.menuItem} onClick={() => {
                console.log("Attach file");
                setShowAttachMenu(false);
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
                  <polyline points="13 2 13 9 20 9"/>
                </svg>
                <span>Attach a file</span>
              </button>
              <button className={styles.menuItem} onClick={() => {
                console.log("Share location");
                setShowAttachMenu(false);
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Share location</span>
              </button>
              <button className={styles.menuItem} onClick={() => {
                console.log("Survey");
                setShowAttachMenu(false);
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="20" x2="12" y2="10"/>
                  <line x1="18" y1="20" x2="18" y2="4"/>
                  <line x1="6" y1="20" x2="6" y2="16"/>
                </svg>
                <span>Survey</span>
              </button>
            </div>
          )}
        </div>
        <input
          type="text"
          className={styles.messageInput}
          placeholder="Aa"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit" className={styles.sendButton} aria-label="Send message">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 21l21-9L2 3v7l15 2-15 2z"/>
          </svg>
        </button>
      </form>
    </div>
  );
}
