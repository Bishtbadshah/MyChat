const express = require("express");
const app = express();

const http = require("http").createServer(app);
const io = require("socket.io")(http, {
    cors: { origin: "*" }
});

app.use(express.static("public"));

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

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log("SERVER RUNNING on PORT " + PORT);
});
