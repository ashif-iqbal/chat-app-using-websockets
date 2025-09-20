const express = require("express");
const cors = require("cors");
const { createServer } = require("http");
const { Server } = require("socket.io");
const app = express();
const port = 8000;
const server = createServer(app); // this is the server
const io = new Server(server, {
  cors: {
    origin: "http://127.0.0.1:5500",
    methods: ["GET", "POST"],
    credentials: true,
  },
});
app.get("/", (req, res) => {
  res.send("Backend");
});

io.on("connection", (socket) => {
  console.log("user connected : ", socket.id);
  socket.on("message", (m) => {
    io.emit("to-all", m);
  });
});
server.listen(port, () => {
  console.log(`server running on port ${port}`);
});
