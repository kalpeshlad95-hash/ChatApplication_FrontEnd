
import React, { useState } from "react";
import ChatHeader from "./ChatHeader";
import "./ChatWindow.css";

const ChatWindow = ({ selectedUser }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hey! How are you?",
      sender: "other",
      time: "10:30 AM",
    },
    {
      id: 2,
      text: "I'm good! What about you?",
      sender: "me",
      time: "10:31 AM",
    },
    {
      id: 3,
      text: "I'm doing great. Working on a React project.",
      sender: "other",
      time: "10:32 AM",
    },
  ]);

  const [message, setMessage] = useState("");

  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: message,
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
  };

  return (
    <div className="chat-window">
      {selectedUser ? (
        <>
          <ChatHeader user={selectedUser} />

          <div className="message-list">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`message-row ${msg.sender === "me" ? "sent" : "received"}`}
              >
                <div className="message-bubble">
                  <p>{msg.text}</p>
                  <span>{msg.time}</span>
                </div>
              </div>
            ))}
          </div>

          <form className="message-input" onSubmit={handleSendMessage}>
            <input
              type="text"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit">➤</button>
          </form>
        </>
      ) : (
        <div className="empty-chat">
          <h2>Welcome to Chat App</h2>
          <p>Select a user to start chatting.</p>
        </div>
      )}
    </div>
  );
};

export default ChatWindow;
