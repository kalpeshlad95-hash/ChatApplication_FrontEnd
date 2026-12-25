
import React from "react";
import "./ChatHeader.css";

const ChatHeader = ({ user }) => {
  return (
    <div className="chat-header">
      <div className="chat-header-user">
        <div className="chat-avatar">
          {user?.name?.charAt(0) || "U"}
        </div>

        <div className="chat-user-info">
          <h3>{user?.name || "Select a conversation"}</h3>
          <span className="user-status">
            <span className="online-dot"></span>
            {user?.online ? "Online" : "Offline"}
          </span>
        </div>
      </div>

      <div className="chat-header-actions">
        <button title="Search">🔍</button>
        <button title="Video Call">📹</button>
        <button title="More Options">⋮</button>
      </div>
    </div>
  );
};

export default ChatHeader;
