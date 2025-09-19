const menuBtn = document.querySelector(".menu-btn");
const sideBar = document.querySelector(".side-bar");
const closeBtn = document.getElementById("closeBtn");
//menu list
const home = document.getElementById("home");
const about = document.getElementById("about");
const contact = document.getElementById("contact");
const reserveNow = document.getElementById("reserveNow");
// social
const fbLogo = document.getElementById("fbLogo");
const instaLogo = document.getElementById("instaLogo");
//form popup
const overlay = document.getElementById("overlay");
//form btn
const formBtn = document.getElementById("formBtn");
//form close btn
const formCloseBtn = document.getElementById("formcloseBtn");
//footer-social
const faceBook = document.getElementById("facebook");
const instaGram = document.getElementById("insta");
const whatsApp = document.getElementById("whatsapp");
const teleGram = document.getElementById("telegram");

//menu btn
menuBtn.onclick = () => sideBar.classList.add("open");

//side bar

closeBtn.onclick = () => sideBar.classList.remove("open");

//menu list
if (home) {
    home.onclick = () => {
        location.href = "index.html";
    };
}

if (about) {
    about.onclick = () => {
        location.href = "aboutus.html";
    }
}

if (services) {
    services.onclick = () => {
        location.href = "services.html";
    }
}

if (contact) {
    contact.onclick = () => {
        location.href = "whatsapp://send?phone=6393896609&text=Hello ✨ I’d like to know more about your services.";
    };
}

//social
if (fbLogo) {
    fbLogo.onclick = () => {
        location.href = "https://www.facebook.com/share/17Ry8a9NNr/";
    };
}

if (instaLogo) {
    instaLogo.onclick = () => {
        location.href = "https://www.instagram.com/ethxncartex?igsh=bDZ2eTVhaG5xZW9w";
    };
}

//form

if (formBtn) {
    formBtn.onclick = () => overlay.style.display = "block";
}

if (formCloseBtn) {
    formCloseBtn.onclick = () => overlay.style.display = "none";
}

//footer social

if (faceBook) {
    faceBook.onclick = () => {
        location.href = "https://www.facebook.com/share/17Ry8a9NNr/";
    };
}

if (teleGram) {
    teleGram.onclick = () => {
        location.href = "https:";
    };
}

if (instaGram) {
    instaGram.onclick = () => {
        location.href = "https://www.instagram.com/ethxncartex?igsh=bDZ2eTVhaG5xZW9w";
    };
}

if (whatsApp) {
    whatsApp.onclick = () => {
        location.href = "whatsapp://send?phone=6393896609&text=Hello ✨ I’d like to know more about your services.";
    };
}