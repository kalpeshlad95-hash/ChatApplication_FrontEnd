import React, { useState } from "react";
import "./UserList.css";

const UserList = ({
  users = [],
  selectedUser,
  onSelectUser,
}) => {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="user-list-container">

      {/* Header */}
      <div className="user-list-header">
        <h2>Contacts</h2>
        <span>{users.length} Users</span>
      </div>

      {/* Search */}
      <div className="user-search">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span>🔍</span>
      </div>

      {/* Users */}
      <div className="user-list">

        {filteredUsers.length === 0 ? (
          <div className="no-users-found">
            No users found
          </div>
        ) : (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              className={`user-item ${
                selectedUser?.id === user.id ? "selected" : ""
              }`}
              onClick={() => onSelectUser(user)}
            >
              <div className="user-avatar-wrapper">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="user-avatar"
                  />
                ) : (
                  <div className="user-avatar avatar-placeholder">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                )}

                <span
                  className={`user-status ${
                    user.online ? "online" : "offline"
                  }`}
                />
              </div>

              <div className="user-details">
                <h3>{user.name}</h3>
                <p>
                  {user.online ? "Online" : "Offline"}
                </p>
              </div>

              <span className="user-arrow">›</span>
            </div>
          ))
        )}

      </div>
    </div>
  );
};

export default UserList;
