import { useState } from "react";
import NoteTab from "./Note.jsx";
import RequestTab from "./Request.jsx";
import StoryTab from "./Story.jsx";

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("Note");

  const renderTab = () => {
    switch (activeTab) {
      case "Note":
        return <NoteTab />;
      case "Story":
        return <StoryTab />;
      case "Request":
        return <RequestTab />;
      default:
        return null;
    }
  };

  return (
    <div>
      <nav className="create-page-nav">
        <button
          className={activeTab === "Note" ? "active" : ""}
          onClick={() => setActiveTab("Note")}
        >
          Note
        </button>
        <button
          className={activeTab === "Story" ? "active" : ""}
          onClick={() => setActiveTab("Story")}
        >
          Story
        </button>
        <button
          className={activeTab === "Request" ? "active" : ""}
          onClick={() => setActiveTab("Request")}
        >
          Request
        </button>
      </nav>
      <div style={{ marginTop: "1rem" }}>{renderTab()}</div>
    </div>
  );
}
