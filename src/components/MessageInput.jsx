
import React, { useState } from "react";
import "./MessageInput.css";

const MessageInput = ({ onSendMessage }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    onSendMessage(message.trim());
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="message-input-container" onSubmit={handleSubmit}>
      <button
        type="button"
        className="attachment-btn"
        title="Attach file"
        onClick={() => alert("Attachment feature coming soon!")}
      >
        📎
      </button>

      <button
        type="button"
        className="emoji-btn"
        title="Emoji"
        onClick={() => setMessage((prev) => prev + " 😊")}
      >
        😊
      </button>

      <textarea
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
      />

      <button
        type="submit"
        className="send-btn"
        disabled={!message.trim()}
        title="Send message"
      >
        ➤
      </button>
    </form>
  );
};

export default MessageInput;

import React, { useState } from "react";
import "./MessageInput.css";

const MessageInput = ({ onSendMessage }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    onSendMessage(message.trim());
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="message-input-container" onSubmit={handleSubmit}>
      <button
        type="button"
        className="attachment-btn"
        title="Attach file"
        onClick={() => alert("Attachment feature coming soon!")}
      >
        📎
      </button>

      <button
        type="button"
        className="emoji-btn"
        title="Emoji"
        onClick={() => setMessage((prev) => prev + " 😊")}
      >
        😊
      </button>

      <textarea
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
      />

      <button
        type="submit"
        className="send-btn"
        disabled={!message.trim()}
        title="Send message"
      >
        ➤
      </button>
    </form>
  );
};

export default MessageInput;
