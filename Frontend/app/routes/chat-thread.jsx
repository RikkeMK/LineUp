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
  const messagesEndRef = useRef(null);
  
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
        <button className={styles.menuButton} aria-label="More options">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="2"/>
            <circle cx="12" cy="12" r="2"/>
            <circle cx="12" cy="19" r="2"/>
          </svg>
        </button>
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
        <button type="button" className={styles.attachButton} aria-label="Attach file">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        </button>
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
