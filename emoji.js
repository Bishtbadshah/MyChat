/*
   EMOJI PICKER FOR WHATSAPP CLONE
   -----------------------------------------
   ✔ Emoji panel
   ✔ Click to insert emoji
   ✔ Works with message box
*/

function chooseEmoji() {
    var box = document.getElementById("emojiBox");

    if (box.style.display === "none") {
        box.style.display = "block";
    } else {
        box.style.display = "none";
    }
}

/* EMOJI LIST */
var emojiList =
"😀 😃 😄 😁 😆 😅 😂 🤣 🙂 🙃 😉 😊 😇 " +
"😍 🤩 😘 😗 😙 😚 😋 😛 😜 🤪 🤨 🧐 " +
"😐 😑 😶 😏 😒 🙄 😬 🤥 😌 😔 😪 🤤 " +
"😴 😷 🤒 🤕 🤢 🤮 🤧 😵 🤯 🤠 😎 🥳 " +
"😕 😟 🙁 ☹ 😮 😯 😲 😳 🥺 😦 😧 😨 😰 " +
"🥶 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 " +
"💩 👻 💀 ☠ 👽 🤖 🎃 ❤️ 💛 💚 💙 💜 " +
"👍 👎 👊 ✊ 🤛 🤜 🤝 🙏";

/* SPLIT EMOJIS */
var emojis = emojiList.split(" ");

/* LOAD EMOJIS INTO PANEL */
window.onload = function () {

    var panel = document.getElementById("emojiBox");

    for (var i = 0; i < emojis.length; i++) {

        var span = document.createElement("span");
        span.style.fontSize = "22px";
        span.style.margin = "5px";
        span.style.cursor = "pointer";
        span.innerHTML = emojis[i];

        span.onclick = function () {
            var msg = document.getElementById("msg");
            msg.value = msg.value + this.innerHTML;
            msg.focus();
        };

        panel.appendChild(span);
    }
};