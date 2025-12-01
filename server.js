const express = require("express");
const app = express();
const http = require("http").Server(app);
const io = require("socket.io")(http);

// PUBLIC FOLDER
app.use(express.static("public"));

// USERS LIST
var users = {}; // socket.id → username

io.on("connection", function(socket) {

    console.log("User connected:", socket.id);

    // USER JOIN
    socket.on("join", function(name) {
        users[socket.id] = name;

        io.emit("onlineStatus", name + " is online");
        io.emit("message", name + " joined the chat");
    });

    // REAL-TIME TEXT MESSAGE
    socket.on("sendMessage", function(data) {
        // data = { msg, from, to }
        io.emit("receiveMessage", data.from + ": " + data.msg);
    });

    // TYPING START
    socket.on("typing", function(name) {
        io.emit("typingStatus", name + " is typing...");
    });

    // TYPING STOP
    socket.on("stopTyping", function() {
        io.emit("typingStatus", "");
    });

    // USER IDLE → LAST SEEN
    socket.on("idle", function(time) {
        if (users[socket.id]) {
            io.emit(
                "onlineStatus",
                users[socket.id] + " last seen at " + time
            );
        }
    });

    // IMAGE / VIDEO SEND
    socket.on("sendImage", function(data) {
        // data = { from, img }
        io.emit("receiveImage", data);
    });

    // FILE SEND (PDF, DOC)
    socket.on("sendFile", function(data) {
        // data = { from, fileName, url }
        io.emit("receiveFile", data);
    });

    // GROUP CREATE
    socket.on("createGroup", function(groupData) {
        io.emit("groupCreated", groupData);
    });

    // GROUP MESSAGE
    socket.on("groupMessage", function(data) {
        // data = { sender, msg }
        io.emit("groupMessage", data.sender + ": " + data.msg);
    });

    // USER DISCONNECT
    socket.on("disconnect", function() {
        if (users[socket.id]) {
            let name = users[socket.id];
            let t = new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

            io.emit("onlineStatus", name + " last seen at " + t);
            io.emit("message", name + " left the chat");

            delete users[socket.id];
        }
    });
});

// START SERVER
http.listen(3000, function() {
    console.log("SERVER RUNNING -> http://localhost:3000");
});
