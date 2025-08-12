let photoIndex = 0;
const photos = ["photo1.jpg", "photo2.jpg"];
function openEnvelope() {
    const envelope = document.querySelector(".envelope");
    envelope.classList.add("open");
    setTimeout(() => {
        document.querySelector(".envelope-section").classList.add("hidden");
        document.querySelector(".photo-section").classList.remove("hidden");
        startPhotoLoop();
        setTimeout(showEnding, 5000);
    }, 1000);
}
function startPhotoLoop() {
    const img = document.getElementById("photo");
    setInterval(() => {
        photoIndex = (photoIndex + 1) % photos.length;
        img.style.opacity = 0;
        setTimeout(() => {
            img.src = photos[photoIndex];
            img.style.opacity = 1;
        }, 500);
    }, 3000);
}
function showEnding() {
    document.querySelector(".photo-section").classList.add("hidden");
    document.querySelector(".ending").classList.remove("hidden");
    typeWriter("Happy Birthday my love ❤️");
}
function typeWriter(text, i = 0) {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        setTimeout(() => typeWriter(text, i + 1), 100);
    }
}

// Simple animated background hearts
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let hearts = [];
for (let i = 0; i < 30; i++) {
    hearts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 20 + 10,
        speed: Math.random() * 1 + 0.5
    });
}
function drawHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255, 111, 145, 0.8)";
    hearts.forEach(h => {
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.size / 2, 0, Math.PI * 2);
        ctx.fill();
        h.y -= h.speed;
        if (h.y < -h.size) {
            h.y = canvas.height + h.size;
            h.x = Math.random() * canvas.width;
        }
    });
    requestAnimationFrame(drawHearts);
}
drawHearts();
