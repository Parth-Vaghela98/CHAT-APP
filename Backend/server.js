import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const ROOM = "group";

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // JOIN ROOM
  socket.on("joinRoom", (username) => {
    socket.join(ROOM);

    io.to(ROOM).emit("roomnotice", username);
  });

  // SEND TEXT MESSAGE
  socket.on("send_message", (data) => {
    socket.to(ROOM).emit("receive_message", data);
  });

  // SEND FILE
  socket.on("send_file", (data) => {
    socket.to(ROOM).emit("receive_file", data);
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });

  // CALL
socket.on("call-user", (offer) => {
  socket.to("group").emit("call-made", offer);
});

socket.on("make-answer", (answer) => {
  socket.to("group").emit("answer-made", answer);
});

socket.on("ice-candidate", (candidate) => {
  socket.to("group").emit("ice-candidate", candidate);
});
});

app.get("/", (req, res) => {
  res.send("Server is running...");
});

server.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});