import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true,
  },
});

const userSocketMap = {};

export function getReceiverSocketID(userId) {
  return userSocketMap[String(userId)];
}

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;

  if (userId) {
    userSocketMap[String(userId)] = socket.id;
  }

  console.log("Socket connected:", socket.id, "User:", userId);
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    // Delete only if THIS socket is still the user's current socket.
    if (userSocketMap[String(userId)] === socket.id) {
      delete userSocketMap[String(userId)];
    }

    console.log("Socket disconnected:", socket.id, "User:", userId);
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

export { io, app, server };