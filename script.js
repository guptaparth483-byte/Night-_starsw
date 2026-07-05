// Romantic messages
const messages = [
"My Kuchu Puchu, you make my world brighter. 🥹❤️",
"Hey Sweetheart, thank you for being in my life. 🌸",
"My Princess, you're my favorite person forever. 👑❤️",
"My Pretty Girl, you look beautiful even when you don't realize it. 💕",
"My Sunshine, you light up even my darkest days. ☀️",
"My Cutie Pie, I can't stop smiling because of you. 😊❤️",
"My Baby, I'm so lucky that I found you. 🫶",
"My Love, every heartbeat reminds me of you. ❤️",
"My Angel, thank you for making life so special. 😇",
"My Happy Place is wherever you are. 🌍❤️",
"You're my favorite notification every single day. 📱💕",
"My Gorgeous Girl, you deserve all the happiness in the world. 🌹",
"I hope one day we'll watch the real stars together. ✨",
"You'll always be my first choice. ❤️",
"My Heart feels complete when I'm with you. 💖",
"My Sweetie, I wish I could hug you right now. 🤗",
"My Beautiful Soul, never forget how amazing you are. 🌸",
"I love your smile more than anything else. 😊❤️",
"My Forever Person, thank you for choosing me. 💍",
"My Kuchu Puchu, I love you more than all the stars in the sky. 🌌❤️",
"You're my safe place. 🤍",
"My Good Girl, I'm always proud of you. 🥰",
"Every love story is beautiful, but ours is my favorite. 💞",
"I'll always be your biggest supporter. 🌹",
"My sweetheart, I still get butterflies because of you. 🦋❤️",
"You make ordinary moments feel magical. ✨",
"If I had one wish, I'd choose you again and again. ❤️",
"No matter how busy life gets, you'll always be my priority. 💕",
"I love you to the moon and back, my princess. 🌙❤️",
"Forever yours, my Kuchu Puchu. 🫶❤️"
];


const stars = document.querySelectorAll(".star");
const popup = document.getElementById("popup");
const message = document.getElementById("message");
const closeBtn = document.getElementById("closeBtn");
const finalMessage = document.getElementById("finalMessage");
const moon = document.getElementById("moon");

let clicked = 0;
let moonClicks = 0;

// Randomly place stars
stars.forEach((star, index) => {
    star.style.left = Math.random() * 90 + "%";
    star.style.top = Math.random() * 80 + "%";

    star.addEventListener("click", () => {
        if (star.classList.contains("done")) return;

        star.classList.add("done");
        star.style.background = "#ffd700";
        star.style.boxShadow = "0 0 25px gold";

        message.innerText = messages[index];
        popup.classList.remove("hidden");

        clicked++;

        if (clicked === stars.length) {
            setTimeout(() => {
                finalMessage.classList.remove("hidden");
                createHearts();
            }, 1000);
        }
    });
});

closeBtn.onclick = () => {
    popup.classList.add("hidden");
};

// Secret moon message
moon.addEventListener("click", () => {
    moonClicks++;

    if (moonClicks === 5) {
        popup.classList.remove("hidden");
        message.innerText =
            "🌙 Hi, my Kuchu Puchu ❤️\nIf you're reading this, congratulations! You found my little secret.\nI just wanted to remind you that you're the most beautiful part of my life. Every star in this sky shines, but none shines as brightly as you. I love you forever, Sweetheart. 🌙❤️";
        moonClicks = 0;
    }
});

// Floating hearts
function createHearts() {
    setInterval(() => {
        const heart = document.createElement("div");

        heart.innerHTML = "❤️";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";
        heart.style.fontSize = Math.random() * 20 + 20 + "px";
        heart.style.pointerEvents = "none";
        heart.style.transition = "4s linear";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.top = "-100px";
            heart.style.opacity = "0";
        }, 100);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }, 300);
}