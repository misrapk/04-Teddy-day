const teddy = document.getElementById("teddy");
const message = document.getElementById("message");
const counter = document.getElementById("counter");
const heartsBg = document.getElementById("hearts-bg");

/* =========================
   STATE + MEMORY
========================= */
let hugs = Number(localStorage.getItem("teddy-hugs")) || 0;
let pressTimer = null;
let isLongHug = false;

const isMobile = window.innerWidth < 600;

/* =========================
   TEDDY EVOLUTION
========================= */
function updateTeddyFace() {
  if (hugs >= 10) teddy.textContent = "🧸❤️";
  else if (hugs >= 7) teddy.textContent = "🧸🥹";
  else if (hugs >= 4) teddy.textContent = "🧸😊";
  else teddy.textContent = "🧸";
}

/* =========================
   FLOATING HEARTS
========================= */
function createHeart() {
  const h = document.createElement("div");
  h.className = "heart";
  h.textContent = "🤍";
  h.style.left = Math.random() * 100 + "vw";
  h.style.animationDuration = Math.random() * 6 + 6 + "s";
  heartsBg.appendChild(h);
  setTimeout(() => h.remove(), 12000);
}
setInterval(createHeart, isMobile ? 1400 : 900);

/* =========================
   MESSAGES
========================= */
function getMessage(count, long = false) {
  if (long) return "That long hug felt like home 🤍";
  if (count === 1) return "Here’s a warm hug for you 🤍";
  if (count === 3) return "Teddy is already feeling better 🧸";
  if (count === 5) return "Okay wow… teddy is blushing now 🥹";
  if (count === 8) return "You give the safest hugs 🤍";
  if (count === 10) return "Teddy thinks you’re its favorite person ❤️";
  return "Hug received 🧸";
}

/* =========================
   SHORT HUG
========================= */
function shortHug() {
  if (isLongHug) return;

  hugs++;
  localStorage.setItem("teddy-hugs", hugs);

  updateTeddyFace();

  teddy.classList.add("hug");
  message.textContent = getMessage(hugs);
  message.classList.add("show");
  counter.textContent = `Total hugs so far: ${hugs}`;

  if (navigator.vibrate) navigator.vibrate(40);

  setTimeout(() => teddy.classList.remove("hug"), 400);
}

/* =========================
   LONG HUG
========================= */
function longHug() {
  isLongHug = true;
  hugs++;
  localStorage.setItem("teddy-hugs", hugs);

  updateTeddyFace();

  teddy.classList.add("long-hug", "pulse");
  message.textContent = getMessage(hugs, true);
  message.classList.add("show");
  counter.textContent = `Total hugs so far: ${hugs}`;

  // 💓 Heartbeat vibration
  if (navigator.vibrate) navigator.vibrate([60, 80, 60]);

  setTimeout(() => {
    teddy.classList.remove("long-hug", "pulse");
    isLongHug = false;
  }, 900);
}

/* =========================
   PRESS HANDLING
========================= */
teddy.addEventListener("mousedown", () => {
  pressTimer = setTimeout(longHug, 600);
});

teddy.addEventListener("mouseup", () => {
  if (pressTimer) {
    clearTimeout(pressTimer);
    shortHug();
  }
});

teddy.addEventListener("mouseleave", () => {
  clearTimeout(pressTimer);
});

/* 📱 Mobile */
teddy.addEventListener("touchstart", () => {
  pressTimer = setTimeout(longHug, 600);
});

teddy.addEventListener("touchend", () => {
  if (pressTimer) {
    clearTimeout(pressTimer);
    shortHug();
  }
});

/* =========================
   INIT ON LOAD
========================= */
updateTeddyFace();
counter.textContent = hugs > 0 ? `Total hugs so far: ${hugs}` : "";
