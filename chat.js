/*
   WHATSAPP REAL-TIME CHAT ENGINE
   ----------------------------------
   ✔ Contact switch
   ✔ Send / Receive text
   ✔ Typing...
   ✔ Online / Last seen
   ✔ Save messages (storage.js)
   ✔ Groups supported
*/

var socket = io();

var name = prompt("Enter your name:");
socket.emit("join", name);

var currentChat = "";
var currentDP = "";

/* OPEN CHAT */
function openChat(person, dp) {
    currentChat = person;
    currentDP = dp;

    document.getElementById("chatName").innerHTML = person;
    document.getElementById("chatDP").src = dp;

    // LOAD OLD MESSAGES (storage.js)
    loadChat(person);
}

/* SEND TEXT MESSAGE */
document.getElementById("send").onclick = function () {
    var text = document.getElementById("msg").value;

    if (text.trim() === "") return;

    // GROUP CHAT
    if (currentChat.startsWith("Group")) {
        socket.emit("groupMessage", {
            sender: name,
            msg: text
        });
    }
    else {
        // NORMAL CHAT
        socket.emit("sendMessage", {
            msg: text,
            from: name,
            to: currentChat
        });
    }

    // STOP TYPING
    socket.emit("stopTyping");

    // CLEAR BOX
    document.getElementById("msg").value = "";
};

/* RECEIVE TEXT MESSAGE */
socket.on("receiveMessage", function (msg) {

    var div = document.createElement("div");
    div.className = "msg";
    div.innerHTML = msg;

    document.getElementById("messages").appendChild(div);

    // SAVE TO HISTORY
    addMessageToHistory(currentChat, msg);

    // SCROLL DOWN
    document.getElementById("messages").scrollTop =
        document.getElementById("messages").scrollHeight;
});

/* GROUP MESSAGE RECEIVE */
socket.on("groupMessage", function (msg) {

    var div = document.createElement("div");
    div.className = "msg";
    div.innerHTML = msg;

    document.getElementById("messages").appendChild(div);

    // SAVE
    addMessageToHistory(currentChat, msg);
});

/* ONLINE + LAST SEEN */
socket.on("onlineStatus", function (txt) {
    document.getElementById("status").innerHTML = txt;
});

/* TYPING SYSTEM */
document.getElementById("msg").addEventListener("input", function () {

    if (currentChat === "") return;

    socket.emit("typing", name);

    clearTimeout(window.tt);

    window.tt = setTimeout(function () {
        socket.emit("stopTyping");
    }, 900);
});

socket.on("typingStatus", function (txt) {
    document.getElementById("typing").innerHTML = txt;
});

/* IDLE = LAST SEEN */
setInterval(function () {

    var box = document.getElementById("msg");

    if (box.value === "") {
        var t = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        socket.emit("idle", t);
    }

}, 4000);