const joinBtn = document.getElementById("joinBtn");
const contactBtn = document.getElementById("contactBtn");

joinBtn.addEventListener("click", () => {
    alert("Welcome to DARASA TECH! Enrollment is now open.");
});

contactBtn.addEventListener("click", () => {
    alert("Contact DARASA TECH to begin your AI journey.");
});

// Fade-in animation
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const position = card.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s";
});