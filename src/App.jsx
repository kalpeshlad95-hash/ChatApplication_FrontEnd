import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import "./App.css";

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  const currentUser = {
    id: 1,
    name: "Kalpesh",
  };

  const [users] = useState([
    {
      id: 2,
      name: "Rahul Sharma",
      online: true,
      lastMessage: "Hey! How are you?",
      time: "10:30 AM",
      unreadCount: 2,
    },
    {
      id: 3,
      name: "Priya Patel",
      online: true,
      lastMessage: "Let's meet tomorrow",
      time: "09:45 AM",
      unreadCount: 1,
    },
    {
      id: 4,
      name: "Amit Shah",
      online: false,
      lastMessage: "Thanks!",
      time: "Yesterday",
      unreadCount: 0,
    },
    {
      id: 5,
      name: "Neha Singh",
      online: false,
      lastMessage: "See you soon!",
      time: "Yesterday",
      unreadCount: 0,
    },
  ]);

  return (
    <div className="app-container">

      {/* Sidebar */}
      <Sidebar
        users={users}
        selectedUser={selectedUser}
        onSelectUser={setSelectedUser}
        currentUser={currentUser}
      />

      {/* Chat Window */}
      <main className="chat-area">
        <ChatWindow
          selectedUser={selectedUser}
          currentUser={currentUser}
        />
      </main>

    </div>
  );
}

export default App;
