/*
   PROFILE SYSTEM (WHATSAPP STYLE)
   ------------------------------------
   ✔ Change DP
   ✔ Change Name
   ✔ Change About
   ✔ Auto update UI
   ✔ LocalStorage save
*/

function openProfile() {
    document.getElementById("profileBox").style.display = "block";

    if (localStorage.getItem("myName")) {
        document.getElementById("profileName").value =
            localStorage.getItem("myName");
    }

    if (localStorage.getItem("myAbout")) {
        document.getElementById("profileAbout").value =
            localStorage.getItem("myAbout");
    }

    if (localStorage.getItem("myDP")) {
        document.getElementById("profileDP").src =
            localStorage.getItem("myDP");
    }
}

function closeProfile() {
    document.getElementById("profileBox").style.display = "none";
}

function saveProfile() {

    var n = document.getElementById("profileName").value;
    var a = document.getElementById("profileAbout").value;
    var file = document.getElementById("newDP").files[0];

    localStorage.setItem("myName", n);
    localStorage.setItem("myAbout", a);

    document.querySelector(".sidebar-header span").innerHTML = n;

    if (file) {
        var reader = new FileReader();
        reader.onload = function(e) {

            localStorage.setItem("myDP", e.target.result);

            document.querySelector(".mydp").src = e.target.result;
            document.getElementById("profileDP").src = e.target.result;
        };

        reader.readAsDataURL(file);
    }

    alert("Profile saved!");
    closeProfile();
}

/* LOAD AT START */
window.addEventListener("load", function () {

    if (localStorage.getItem("myName")) {
        document.querySelector(".sidebar-header span").innerHTML =
            localStorage.getItem("myName");
    }

    if (localStorage.getItem("myDP")) {
        document.querySelector(".mydp").src =
            localStorage.getItem("myDP");
    }
});