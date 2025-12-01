/*
   WHATSAPP GROUP SYSTEM
   --------------------------------------------
   ✔ Create group
   ✔ DP upload
   ✔ Members
   ✔ Add to chat list
   ✔ Group chat messages
*/

function openGroupPopup() {
    document.getElementById("groupBox").style.display = "block";
}

function closeGroupPopup() {
    document.getElementById("groupBox").style.display = "none";
}

function createGroup() {

    var gname = document.getElementById("groupName").value;
    var members = document.getElementById("groupMembers").value;
    var file = document.getElementById("groupDP").files[0];

    if (gname.trim() === "") {
        alert("Enter group name!");
        return;
    }

    var dpBase64 = "images/default.jpg";

    if (file) {
        var reader = new FileReader();
        reader.onload = function(e) {
            dpBase64 = e.target.result;

            sendGroup(gname, members, dpBase64);
        };
        reader.readAsDataURL(file);
    } else {
        sendGroup(gname, members, dpBase64);
    }
}

function sendGroup(n, m, dp) {
    socket.emit("createGroup", {
        name: n,
        members: m,
        dp: dp
    });

    closeGroupPopup();
    alert("Group created!");
}

/* NEW GROUP ADDED */
socket.on("groupCreated", function (group) {

    var list = document.querySelector(".chat-list");

    var div = document.createElement("div");
    div.className = "chat-item";

    div.onclick = function () {
        openChat(group.name, group.dp);
    };

    div.innerHTML =
        "<img src='" + group.dp + "' class='dp'>" +
        "<span>" + group.name + "</span>";

    list.appendChild(div);
});

/* RECEIVE GROUP MESSAGE */
socket.on("groupMessage", function (msg) {

    var div = document.createElement("div");
    div.className = "msg";
    div.innerHTML = msg;

    document.getElementById("messages").appendChild(div);

    addMessageToHistory(currentChat, msg);
});