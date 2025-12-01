const express = require("express");
const app = express();
const http = require("http").Server(app);
const io = require("socket.io")(http, {
    cors: {
        origin: "*",
    }
});

// Public folder serve karega
app.use(express.static("public"));

// Socket connection
io.on("connection", (socket) => {
    console.log("User Connected");

    socket.on("join", (name) => {
        socket.username = name;
        io.emit("message", ${name} joined the chat);
    });

    socket.on("sendMessage", (msg) => {
        io.emit("message", ${socket.username}: ${msg});
    });

    socket.on("disconnect", () => {
        io.emit("message", ${socket.username} left the chat);
    });
});

// ---------- IMPORTANT FOR RENDER ----------
const PORT = process.env.PORT || 3000;   // Render automatically PORT deta hai

http.listen(PORT, () => {
    console.log("SERVER RUNNING → http://localhost:" + PORT);
});
