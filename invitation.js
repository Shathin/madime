const entrance = document.querySelector(".entrance");
const coverTitle = entrance.querySelector(".cover-title");
const weds = coverTitle.querySelector(".weds");
const scrollCue = entrance.querySelector(".scroll-cue");
const scrollLabel = scrollCue.querySelector("span");
const eventsJump = document.querySelector(".events-jump");
const eventsSection = document.querySelector("#events");
const storyDoorScene = document.querySelector(".story-door-scene");
const storyDoorStage = storyDoorScene.querySelector(".story-door-stage");
const storyDoorCue = storyDoorStage.querySelector(".story-door-cue");
const [shathinDoorPair, madhuriDoorPair] = storyDoorStage.querySelectorAll(".story-door-pair");
const [shathinDoor, madhuriDoor] = storyDoorStage.querySelectorAll(".story-door");
const motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
const coverScrollRate = 1.5;
// Pixels below the original Scroll label. Use a negative value to stop higher.
const coverStopOffset = 0;
let scrollFrame;

function coverTravel(coverTop) {
  const cueText = scrollLabel.getBoundingClientRect();
  const cueTextCenter = cueText.top + cueText.height / 2 - coverTop;
  const wedsCenter = coverTitle.offsetTop + weds.offsetTop + weds.offsetHeight / 2;
  return Math.max(0, cueTextCenter + coverStopOffset - wedsCenter);
}

function updateScrollEffects() {
  scrollFrame = undefined;
  const coverBounds = entrance.getBoundingClientRect();
  const shortcutStyle = getComputedStyle(eventsJump);
  const shortcutRoom = parseFloat(shortcutStyle.height) + 2 * parseFloat(shortcutStyle.bottom);
  const hideEventsJump = coverBounds.bottom > window.innerHeight - shortcutRoom
    || eventsSection.getBoundingClientRect().top <= 1;
  if (eventsJump.hidden !== hideEventsJump) eventsJump.hidden = hideEventsJump;
  if (!motionPreference.matches) return;

  const doorBounds = storyDoorScene.getBoundingClientRect();
  const stageHeight = storyDoorStage.offsetHeight;
  const doorScroll = -doorBounds.top;
  // Keep the entrance distance independent of the extra scroll space for the shake.
  const viewportHeight = window.innerHeight;
  const settleDistance = Math.min(stageHeight * .23, Math.max(0, doorBounds.height - stageHeight));
  const doorProgress = Math.min(1, Math.max(0, (viewportHeight + doorScroll) / (viewportHeight + settleDistance)));
  const remainingTravel = (1 - doorProgress) * (1 - .5 * doorProgress);
  const lowerDoorTravel = stageHeight - shathinDoorPair.offsetTop + 4;
  const upperDoorTravel = madhuriDoorPair.offsetTop + madhuriDoorPair.offsetHeight + 4;
  storyDoorStage.style.setProperty("--shathin-door-shift", `${lowerDoorTravel * remainingTravel}px`);
  storyDoorStage.style.setProperty("--madhuri-door-shift", `${-upperDoorTravel * remainingTravel}px`);
  storyDoorStage.style.setProperty("--story-door-opacity", doorProgress);
  storyDoorStage.classList.toggle("is-settled", doorProgress === 1 && doorBounds.bottom > 0);

  const coverTop = coverBounds.top;
  const scrolled = Math.max(0, -coverTop);
  const distance = coverTravel(coverTop);
  const shift = Math.min(distance, scrolled * coverScrollRate);
  const progress = distance ? shift / distance : 0;
  const opacity = Math.max(0, 1 - progress / .6);

  entrance.style.setProperty("--cover-shift", `${shift}px`);
  entrance.style.setProperty("--scroll-cue-opacity", opacity);
  entrance.style.setProperty("--scroll-cue-visibility", opacity === 0 ? "hidden" : "visible");
}

function scheduleScrollUpdate() {
  if (scrollFrame === undefined) scrollFrame = requestAnimationFrame(updateScrollEffects);
}

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);
window.addEventListener("pageshow", scheduleScrollUpdate);
motionPreference.addEventListener("change", scheduleScrollUpdate);
scrollCue.addEventListener("click", (event) => {
  if (!motionPreference.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const coverTop = entrance.getBoundingClientRect().top;
  const distance = coverTravel(coverTop);
  if (distance === 0) return;

  event.preventDefault();
  window.scrollTo({
    top: window.scrollY + coverTop + distance / coverScrollRate,
    behavior: "smooth"
  });
});
document.fonts.ready.then(scheduleScrollUpdate);
scheduleScrollUpdate();

const shathinDialogue = document.getElementById(shathinDoor.getAttribute("aria-controls"));
const madhuriDialogue = document.getElementById(madhuriDoor.getAttribute("aria-controls"));

for (const door of [shathinDoor, madhuriDoor]) {
  door.addEventListener("click", () => {
    const open = door.getAttribute("aria-expanded") !== "true";
    door.setAttribute("aria-expanded", String(open));
    door.setAttribute("aria-label", `${open ? "Close" : "Open"} ${door.dataset.name}’s door`);
    const shathinOpen = shathinDoor.getAttribute("aria-expanded") === "true";
    const bothOpen = shathinOpen && madhuriDoor.getAttribute("aria-expanded") === "true";
    shathinDialogue.hidden = !shathinOpen;
    madhuriDialogue.hidden = !bothOpen;
    storyDoorCue.toggleAttribute("data-complete", bothOpen);
  });
}

const countdown = document.querySelector("#countdown");
const weddingDay = Date.parse(document.querySelector("#wedding-date").dateTime);

function updateCountdown() {
  const remaining = weddingDay - Date.now();
  countdown.hidden = remaining <= 0;
  if (countdown.hidden) return;

  const totalMinutes = Math.floor(remaining / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor(totalMinutes / 60) % 24;
  const minutes = totalMinutes % 60;
  countdown.textContent = `${days} ${days === 1 ? "day" : "days"} · ${hours} hrs · ${minutes} min`;
  window.setTimeout(updateCountdown, (remaining % 60000) + 1);
}

updateCountdown();

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-entering");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -12% 0px" });

  for (const content of document.querySelectorAll(".section-content")) {
    sectionObserver.observe(content);
  }
}
