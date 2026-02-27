// Mobile menu
function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}

// Smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Fake form submit
function sendMessage(event) {
    event.preventDefault();
    document.getElementById("message-status").innerText =
        "Message sent successfully!";
}

// 🌙 Dark/Light Mode
function toggleTheme() {
    document.body.classList.toggle("light-mode");
}

// ⚡ Typing Effect
const words = ["AI Developer", "IT Specialist", "Problem Solver", "Tech Creator"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {
    currentWord = words[i];

    if (!isDeleting) {
        document.getElementById("typing").textContent =
            currentWord.substring(0, j++);
        if (j > currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1000);
            return;
        }
    } else {
        document.getElementById("typing").textContent =
            currentWord.substring(0, j--);
        if (j < 0) {
            isDeleting = false;
            i = (i + 1) % words.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();