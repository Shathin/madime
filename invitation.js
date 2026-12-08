const entrance = document.querySelector(".entrance");
const entranceScene = entrance.parentElement;
const scrollCue = entrance.querySelector(".scroll-cue");
const story = document.querySelector("#story");
const storyDoorScene = document.querySelector(".story-door-scene");
const storyDoorStage = storyDoorScene.querySelector(".story-door-stage");
const [shathinDoorPair, madhuriDoorPair] = storyDoorStage.querySelectorAll(".story-door-pair");
const [shathinDoor, madhuriDoor] = storyDoorStage.querySelectorAll(".story-door");
const motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");
let scrollFrame;
let doorRevealStarted = false;

entranceScene.parentElement.classList.add("has-entrance-zoom");

function updateEntrance(storyTop) {
  const sceneBounds = entranceScene.getBoundingClientRect();
  const coverHeight = entrance.offsetHeight;
  // The CSS overlap and anchor offset use the same viewport, even while Chrome's toolbar moves.
  const fadeDistance = -parseFloat(getComputedStyle(story).scrollMarginBlockStart);
  const remaining = storyTop + fadeDistance;
  const viewportHeight = sceneBounds.bottom - remaining;
  const pinOffset = Math.max(0, coverHeight - viewportHeight);
  const travel = Math.max(1, sceneBounds.height - coverHeight);
  const progress = Math.min(1, Math.max(0, (-sceneBounds.top - pinOffset) / travel));

  const fade = remaining > 1 ? Math.min(1, remaining / fadeDistance) : 0;
  const opacity = fade * fade * (3 - 2 * fade);
  const copyOpacity = Math.min(1, Math.max(0, (0.6 - progress) / 0.3));

  entrance.style.setProperty("--entrance-pin-top", `${-pinOffset}px`);
  entrance.style.setProperty("--entrance-scale", 1 + 1.45 * progress * progress);
  entrance.style.setProperty("--entrance-copy-opacity", copyOpacity);
  entrance.style.setProperty("--entrance-copy-visibility", copyOpacity === 0 ? "hidden" : "visible");
  entrance.style.setProperty("--entrance-opacity", opacity);
  entrance.style.setProperty("--entrance-visibility", opacity === 0 ? "hidden" : "visible");
  return opacity === 0;
}

function updateScrollEffects() {
  scrollFrame = undefined;
  const doorBounds = storyDoorScene.getBoundingClientRect();
  if (!motionPreference.matches) {
    if (doorBounds.top <= 1 && doorBounds.bottom > 0) startDoorReveal();
    return;
  }

  const stageHeight = storyDoorStage.offsetHeight;
  const doorScroll = -doorBounds.top;
  // Let the doors settle before starting the reveal.
  const viewportHeight = window.innerHeight;
  const entranceComplete = updateEntrance(doorBounds.top);
  const settleDistance = Math.min(stageHeight * .23, Math.max(0, doorBounds.height - stageHeight));
  const doorProgress = Math.min(1, Math.max(0, (viewportHeight + doorScroll) / (viewportHeight + settleDistance)));
  const remainingTravel = (1 - doorProgress) * (1 - .5 * doorProgress);
  const lowerDoorTravel = stageHeight - shathinDoorPair.offsetTop + 4;
  const upperDoorTravel = madhuriDoorPair.offsetTop + madhuriDoorPair.offsetHeight + 4;
  storyDoorStage.style.setProperty("--shathin-door-shift", `${lowerDoorTravel * remainingTravel}px`);
  storyDoorStage.style.setProperty("--madhuri-door-shift", `${-upperDoorTravel * remainingTravel}px`);
  storyDoorStage.style.setProperty("--story-door-opacity", doorProgress);
  if (entranceComplete && doorProgress === 1 && doorBounds.bottom > 0) startDoorReveal();
}

function scheduleScrollUpdate() {
  if (scrollFrame === undefined) scrollFrame = requestAnimationFrame(updateScrollEffects);
}

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);
window.visualViewport?.addEventListener("resize", scheduleScrollUpdate);
window.addEventListener("pageshow", scheduleScrollUpdate);
motionPreference.addEventListener("change", scheduleScrollUpdate);
scrollCue.addEventListener("click", (event) => {
  if (!motionPreference.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  story.scrollIntoView({ block: "start", behavior: "smooth" });
});
storyDoorStage.addEventListener("focusin", (event) => {
  if (!motionPreference.matches || !event.target.matches(":focus-visible")) return;
  if (entranceScene.getBoundingClientRect().bottom > window.innerHeight + 1) {
    story.scrollIntoView({ block: "start", behavior: "instant" });
  }
});

const shathinDialogue = document.getElementById(shathinDoor.getAttribute("aria-controls"));
const madhuriDialogue = document.getElementById(madhuriDoor.getAttribute("aria-controls"));

function setDoorOpen(door, open) {
  door.setAttribute("aria-expanded", String(open));
  door.setAttribute("aria-label", `${open ? "Close" : "Open"} ${door.dataset.name}’s door`);
  const shathinOpen = shathinDoor.getAttribute("aria-expanded") === "true";
  const bothOpen = shathinOpen && madhuriDoor.getAttribute("aria-expanded") === "true";
  shathinDialogue.hidden = !shathinOpen;
  madhuriDialogue.hidden = !bothOpen;
}

async function startDoorReveal() {
  if (doorRevealStarted) return;
  doorRevealStarted = true;

  for (const door of [shathinDoor, madhuriDoor]) {
    if (door.getAttribute("aria-expanded") === "true") continue;

    if (motionPreference.matches) {
      door.classList.add("is-shaking");
      const shutters = door.querySelector(".story-door-shutters");
      const shake = shutters.getAnimations().find(
        (animation) => animation.animationName === "story-door-nudge"
      );
      await shake?.finished.catch(() => {});
      // A tap during the shake takes over this door.
      if (!door.classList.contains("is-shaking")) continue;
      door.classList.remove("is-shaking");
    }

    setDoorOpen(door, true);
    if (door === shathinDoor && motionPreference.matches) {
      // Give the groom's shutters time to open before the bride's door shakes.
      await new Promise((resolve) => window.setTimeout(resolve, 550));
    }
  }
}

for (const door of [shathinDoor, madhuriDoor]) {
  door.addEventListener("click", () => {
    door.classList.remove("is-shaking");
    setDoorOpen(door, door.getAttribute("aria-expanded") !== "true");
  });
}

document.fonts.ready.then(scheduleScrollUpdate);
scheduleScrollUpdate();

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
  const artworkObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.removeAttribute("data-defer-artwork");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "100px 0px" });

  for (const section of document.querySelectorAll("[data-defer-artwork]")) {
    artworkObserver.observe(section);
  }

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
