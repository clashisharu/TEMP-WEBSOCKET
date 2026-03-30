const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(express.json());

// Create HTTP server
const httpServer = http.createServer(app);

// Attach Socket.IO
const io = new Server(httpServer, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("chat message", (msg) => {
    console.log("Received:", msg);
    io.emit("chat message", msg); // broadcast
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Broadcast endpoint for PHP
app.post("/broadcast", (req, res) => {
  const msg = req.body;
  console.log("BROADCAST REQUEST:", msg);
  io.emit("chat message", msg);
  res.json({ success: true });
});

// Start server
httpServer.listen(3001, () => {
  console.log("Socket.IO server running on http://localhost:3001");
});
