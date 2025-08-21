// Configuration
const BIRTHDAY_PERSON_NAME = "Ayushi"; // change here if needed

// Target: local time 22 Aug 2025, 00:00:00
// Months are 0-indexed (7 = August)
const TARGET_DATE = new Date(2025, 7, 22, 0, 0, 0);

// Elements
const el = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  confettiBtn: document.getElementById("confettiBtn"),
  midnightMsg: document.getElementById("midnightMsg"),
  heroTitle: document.getElementById("heroTitle"),
};

// Personalize title and alt text
if (el.heroTitle) {
  el.heroTitle.textContent = `Happy Birthday, ${BIRTHDAY_PERSON_NAME}!`;
}
document.querySelectorAll(".grid img").forEach((img, idx) => {
  img.alt = `${BIRTHDAY_PERSON_NAME} photo ${idx + 1}`;
});

function formatTwoDigits(value) {
  return String(value).padStart(2, "0");
}

function computeTimeParts(msRemaining) {
  const totalSeconds = Math.max(0, Math.floor(msRemaining / 1000));
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function updateCountdown() {
  const now = new Date();
  const diff = TARGET_DATE.getTime() - now.getTime();
  const reached = diff <= 0;

  const { days, hours, minutes, seconds } = computeTimeParts(diff);

  el.days.textContent = String(days);
  el.hours.textContent = formatTwoDigits(hours);
  el.minutes.textContent = formatTwoDigits(minutes);
  el.seconds.textContent = formatTwoDigits(seconds);

  if (reached) {
    if (el.midnightMsg.hidden) {
      el.midnightMsg.hidden = false;
      celebrate(); // one-time burst at midnight
    }
    return true;
  }
  return false;
}

let timerId = null;
function startCountdown() {
  const stopIfReached = () => {
    const done = updateCountdown();
    if (done && timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  };
  stopIfReached();
  if (!timerId) timerId = setInterval(stopIfReached, 1000);
}

// Confetti helpers
function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function celebrate() {
  if (prefersReducedMotion()) return;
  const durationMs = 1200;
  const defaults = { startVelocity: 32, spread: 360, ticks: 80, zIndex: 1000 };

  // Center burst
  confetti({ ...defaults, particleCount: 110, scalar: 0.9, origin: { x: 0.5, y: 0.6 } });

  // Side bursts
  confetti({ ...defaults, particleCount: 60, origin: { x: 0.15, y: 0.2 } });
  confetti({ ...defaults, particleCount: 60, origin: { x: 0.85, y: 0.2 } });

  // Trail
  const end = Date.now() + durationMs;
  (function frame() {
    confetti({
      ...defaults,
      particleCount: 12,
      angle: 60,
      spread: 70,
      origin: { x: Math.random() * 0.2, y: 0 },
    });
    confetti({
      ...defaults,
      particleCount: 12,
      angle: 120,
      spread: 70,
      origin: { x: 1 - Math.random() * 0.2, y: 0 },
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

// Wire up
el.confettiBtn.addEventListener("click", celebrate);

// Kickoff
startCountdown();