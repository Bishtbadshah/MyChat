/*
   WHATSAPP OFFLINE STORAGE SYSTEM
   -----------------------------------------
   ✔ Messages saved in browser
   ✔ Each chat has own history
   ✔ Works with media.js + chat.js
*/

var chatHistory = {};

if (localStorage.getItem("chatHistory")) {
    chatHistory = JSON.parse(localStorage.getItem("chatHistory"));
}

function saveChat() {
    localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
}

function addMessageToHistory(chatName, html) {

    if (!chatHistory[chatName]) {
        chatHistory[chatName] = [];
    }

    chatHistory[chatName].push(html);
    saveChat();
}

function loadChat(chatName) {

    document.getElementById("messages").innerHTML = "";

    if (chatHistory[chatName]) {
        for (var i = 0; i < chatHistory[chatName].length; i++) {
            var div = document.createElement("div");
            div.className = "msg";
            div.innerHTML = chatHistory[chatName][i];

            document.getElementById("messages").appendChild(div);
        }
    }
}