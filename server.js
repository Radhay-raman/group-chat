import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static("public")); // serve index.html

io.on("connection", (socket) => {
  console.log("New user connected:", socket.id);

  // when a user joins, announce to others
  socket.on("joinRoom", (username) => {
    socket.username = username;
    socket.broadcast.emit("message", `${username} joined the chat`);
  });

  // when a user sends a chat message
  socket.on("chatMessage", (msg) => {
    io.emit("message", `${socket.username}: ${msg}`);
  });

  // when a user disconnects
  socket.on("disconnect", () => {
    if (socket.username) {
      io.emit("message", `${socket.username} left the chat`);
    }
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
