import { Server } from "socket.io";

let io;

// Stores which socket belongs to which user
const onlineUsers = new Map();

export const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "https://streamhub-frontend-8r5z.onrender.com",
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    // console.log("Socket Connected:", socket.id);

    socket.on("join", (userId) => {
      onlineUsers.set(userId.toString(), socket.id);

      //   console.log(`${userId} joined`);

      //   console.log("Online Users:", [...onlineUsers.entries()]);
    });

    socket.on("disconnect", () => {
      for (const [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId);
          break;
        }
      }

      //   console.log("Disconnected:", socket.id);
    });
  });
};

export { io, onlineUsers };
