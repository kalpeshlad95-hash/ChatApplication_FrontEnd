
import React from "react";
import "./Message.css";

const Message = ({ message, currentUserId }) => {
  const isOwnMessage = message.senderId === currentUserId;

  return (
    <div className={`message-row ${isOwnMessage ? "sent" : "received"}`}>
      {!isOwnMessage && (
        <div className="message-avatar">
          {message.senderName?.charAt(0) || "U"}
        </div>
      )}

      <div className={`message-bubble ${isOwnMessage ? "own-message" : "other-message"}`}>
        {!isOwnMessage && (
          <span className="message-sender">
            {message.senderName}
          </span>
        )}

        <p className="message-text">{message.text}</p>

        <div className="message-footer">
          <span className="message-time">{message.time}</span>

          {isOwnMessage && (
            <span className={`message-status ${message.status || ""}`}>
              {message.status === "read" ? "✓✓" : "✓"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;
