import api from "./api";

const messageService = {
  // Get all messages between two users
  getMessages: async (userId) => {
    try {
      const response = await api.get(`/messages/${userId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching messages:", error);
      throw error;
    }
  },

  // Send a new message
  sendMessage: async (messageData) => {
    try {
      const response = await api.post("/messages", messageData);
      return response.data;
    } catch (error) {
      console.error("Error sending message:", error);
      throw error;
    }
  },

  // Get a single message by ID
  getMessageById: async (messageId) => {
    try {
      const response = await api.get(`/messages/${messageId}/details`);
      return response.data;
    } catch (error) {
      console.error("Error fetching message:", error);
      throw error;
    }
  },

  // Update a message
  updateMessage: async (messageId, messageData) => {
    try {
      const response = await api.put(
        `/messages/${messageId}`,
        messageData
      );
      return response.data;
    } catch (error) {
      console.error("Error updating message:", error);
      throw error;
    }
  },

  // Delete a message
  deleteMessage: async (messageId) => {
    try {
      const response = await api.delete(`/messages/${messageId}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting message:", error);
      throw error;
    }
  },

  // Mark message as read
  markAsRead: async (messageId) => {
    try {
      const response = await api.patch(`/messages/${messageId}/read`);
      return response.data;
    } catch (error) {
      console.error("Error marking message as read:", error);
      throw error;
    }
  },

  // Get latest conversations
  getConversations: async () => {
    try {
      const response = await api.get("/messages/conversations");
      return response.data;
    } catch (error) {
      console.error("Error fetching conversations:", error);
      throw error;
    }
  },
};

export default messageService;
