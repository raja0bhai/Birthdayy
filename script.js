let current = 1;

function goTo(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + page).classList.add("active");
  current = page;
  generateParticles();
}

function blowCandle() {
  document.getElementById("flame").classList.add("blown");
  document.getElementById("afterBlowBtn").style.display = "block";
}

const colors = [
  "rgba(255,198,213,0.8)",
  "rgba(255,230,200,0.8)",
  "rgba(255,242,204,0.8)"
];

function generateParticles() {
  const layer = document.getElementById("particleLayer");
  layer.innerHTML = "";
  for (let i = 0; i < 25; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = 6 + Math.random() * 14;
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.left = Math.random() * 100 + "%";
    p.style.top = Math.random() * 100 + "%";
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    layer.appendChild(p);
  }
}

const text = "Happy Birthday 🐵";
const typingEl = document.getElementById("typingText");
let i = 0;

function typeText() {
  if (i < text.length) {
    typingEl.textContent += text.charAt(i);
    i++;
    setTimeout(typeText, 120);
  }
}

window.onload = () => {
  generateParticles();
  typeText();
};
