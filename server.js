const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:3000" }, // allow Next.js dev server
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("chat message", (msg) => {
    console.log("Received:", msg);
    // Broadcast to all clients
    io.emit("chat message", msg);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

app.post("/broadcast", (req, res) => {
  const msg = req.body;
  console.log("BROADCAST REQUEST:", msg)
  io.emit("chat message", msg);
  res.json({ success: true });
});

server.listen(3001, () => {
  console.log("Socket.IO server running on http://localhost:3001");
});
