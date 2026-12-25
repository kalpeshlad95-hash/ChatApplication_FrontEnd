
import { io } from "socket.io-client";

const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

let socket = null;

const socketService = {
  // Connect to Socket.IO server
  connect: (userId) => {
    if (socket?.connected) {
      return socket;
    }

    if (!socket) {
      socket = io(SOCKET_URL, {
        autoConnect: false,
        transports: ["websocket"],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });
    }

    socket.auth = { userId };
    socket.connect();

    return socket;
  },

  // Get socket instance
  getSocket: () => socket,

  // Check connection status
  isConnected: () => socket?.connected || false,

  // Join a chat room
  joinRoom: (roomId) => {
    if (!socket) return;
    socket.emit("join_room", roomId);
  },

  // Leave a chat room
  leaveRoom: (roomId) => {
    if (!socket) return;
    socket.emit("leave_room", roomId);
  },

  // Send message
  sendMessage: (messageData) => {
    if (!socket) return;
    socket.emit("send_message", messageData);
  },

  // Listen for incoming messages
  onMessage: (callback) => {
    if (!socket) return;

    socket.on("receive_message", callback);

    return () => {
      socket.off("receive_message", callback);
    };
  },

  // Listen for user online/offline status
  onUserStatus: (callback) => {
    if (!socket) return;

    socket.on("user_status", callback);

    return () => {
      socket.off("user_status", callback);
    };
  },

  // Remove all listeners for an event
  off: (eventName, callback) => {
    if (!socket) return;

    if (callback) {
      socket.off(eventName, callback);
    } else {
      socket.off(eventName);
    }
  },

  // Disconnect socket
  disconnect: () => {
    if (socket) {
      socket.disconnect();
      socket = null;
    }
  },
};

export default socketService;
