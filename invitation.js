const entrance = document.querySelector(".entrance");
const story = document.querySelector(".story");
const portraits = document.querySelector(".portraits");
const family = document.querySelector(".family");
const wedding = document.querySelector(".wedding");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

// Progress runs from the moment the scene reaches the top until its last screenful.
function progress(rect, viewport) {
  return clamp(-rect.top / Math.max(1, rect.height - viewport));
}

function renderMotion() {
  if (reducedMotion.matches) return;
  const viewport = entrance.querySelector(".sticky").offsetHeight;
  const door = progress(entrance.getBoundingClientRect(), viewport);
  if (story.dataset.handsPose) {
    const storyProgress = progress(story.getBoundingClientRect(), viewport);
    const pose = storyProgress < .4 ? "near" : "clasp";
    if (story.dataset.handsPose !== pose) story.dataset.handsPose = pose;
  }
  const familyProgress = progress(family.getBoundingClientRect(), viewport);
  const ceremony = progress(wedding.getBoundingClientRect(), viewport);
  const windows = progress(portraits.getBoundingClientRect(), viewport);
  const approach = clamp(windows / .8);
  const merge = clamp((windows - .6) / .4);

  entrance.style.setProperty("--title-opacity", 1 - clamp(door / .8));
  portraits.style.setProperty("--spread", `${26 * (1 - approach)}%`);
  portraits.style.setProperty("--lift", `${65 * merge}px`);
  portraits.style.setProperty("--tilt", `${-4 + 4 * approach + merge}deg`);
  portraits.style.setProperty("--window-opacity", (.8 + .2 * clamp(windows / .3)) * (1 - clamp((windows - .82) / .18)));
  family.style.setProperty("--family-opacity", 1 - clamp((familyProgress - .65) / .35));
  wedding.style.setProperty("--sway", (-8 + 10 * ceremony) + "px");
  wedding.style.setProperty("--lean", (-3 + 3 * ceremony) + "deg");
}

let scheduled = false;
function scheduleMotion() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    renderMotion();
  });
}

window.addEventListener("scroll", scheduleMotion, { passive: true });
window.addEventListener("resize", scheduleMotion);
reducedMotion.addEventListener("change", scheduleMotion);
renderMotion();

Promise.all([
  story.querySelector(".story-hands-near").decode(),
  story.querySelector(".story-hands-clasp").decode(),
]).then(() => {
  story.dataset.handsPose = "clasp";
  renderMotion();
}, () => {
  // Use the final illustration by itself if the two poses cannot be loaded.
});

for (const portrait of portraits.querySelectorAll(".window")) {
  portrait.addEventListener("click", () => {
    portrait.setAttribute("aria-pressed", String(portrait.getAttribute("aria-pressed") !== "true"));
  });
}

const blessing = document.querySelector("#blessing");
blessing.hidden = false;
blessing.addEventListener("click", () => {
  wedding.classList.add("blessed");
  wedding.querySelector(".ceremony-art img").setAttribute("aria-hidden", "true");
  wedding.querySelector(".tied-art").removeAttribute("aria-hidden");
  document.querySelector("#blessing-message").textContent = "Let’s get them married";
  blessing.textContent = "Yayyyyy";
  blessing.setAttribute("aria-label", "Blessed, forever together");
  blessing.disabled = true;
});

const countdown = document.querySelector("#countdown");
const weddingDay = Date.parse(countdown.dateTime);

function updateCountdown() {
  const remaining = Math.max(0, Math.ceil((weddingDay - Date.now()) / 1000));
  if (remaining === 0) {
    countdown.textContent = "31 January 2027";
    return;
  }

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor(remaining / 3600) % 24;
  const minutes = Math.floor(remaining / 60) % 60;
  const seconds = remaining % 60;
  countdown.textContent = `${days}d · ${hours}h · ${minutes}m · ${seconds}s`;
  window.setTimeout(updateCountdown, 1000);
}

updateCountdown();
