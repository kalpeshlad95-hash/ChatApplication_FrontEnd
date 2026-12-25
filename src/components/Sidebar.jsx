
import React, { useState } from "react";
import "./Sidebar.css";

const Sidebar = ({
  users = [],
  selectedUser,
  onSelectUser,
  currentUser,
}) => {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="sidebar">

      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="profile-section">
          <div className="profile-avatar">
            {currentUser?.name?.charAt(0) || "U"}
          </div>

          <div>
            <h2>Chats</h2>
            <span>Welcome, {currentUser?.name || "User"}</span>
          </div>
        </div>

        <button className="new-chat-btn" title="New Chat">
          +
        </button>
      </div>

      {/* Search Bar */}
      <div className="sidebar-search">
        <input
          type="text"
          placeholder="Search conversations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span>🔍</span>
      </div>

      {/* User List */}
      <div className="conversation-list">
        <h4 className="conversation-title">ALL MESSAGES</h4>

        {filteredUsers.length === 0 ? (
          <div className="no-users">
            No conversations found
          </div>
        ) : (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              className={`conversation-item ${
                selectedUser?.id === user.id ? "active" : ""
              }`}
              onClick={() => onSelectUser(user)}
            >
              <div className="user-avatar-wrapper">
                <div className="user-avatar">
                  {user.name?.charAt(0) || "U"}
                </div>

                {user.online && (
                  <span className="online-indicator"></span>
                )}
              </div>

              <div className="conversation-details">
                <div className="conversation-top">
                  <h3>{user.name}</h3>
                  <span className="conversation-time">
                    {user.time || ""}
                  </span>
                </div>

                <div className="conversation-bottom">
                  <p>{user.lastMessage || "Start a conversation"}</p>

                  {user.unreadCount > 0 && (
                    <span className="unread-count">
                      {user.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default Sidebar;
