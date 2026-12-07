const entrance = document.querySelector(".entrance");
const coverTitle = entrance.querySelector(".cover-title");
const weds = coverTitle.querySelector(".weds");
const scrollLabel = entrance.querySelector(".scroll-cue span");
const coverMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");
// Pixels below the original Scroll label. Use a negative value to stop higher.
const coverStopOffset = 0;
let coverFrame;

function updateCover() {
  coverFrame = undefined;
  if (!coverMotion.matches) return;

  const coverTop = entrance.getBoundingClientRect().top;
  const scrolled = Math.max(0, -coverTop);
  const cueText = scrollLabel.getBoundingClientRect();
  const cueTextCenter = cueText.top + cueText.height / 2 - coverTop;
  const wedsCenter = coverTitle.offsetTop + weds.offsetTop + weds.offsetHeight / 2;
  const distance = Math.max(0, cueTextCenter + coverStopOffset - wedsCenter);
  const shift = Math.min(distance, scrolled * 1.25);
  const progress = distance ? shift / distance : 0;
  const opacity = Math.max(0, 1 - progress / .6);

  entrance.style.setProperty("--cover-shift", `${shift}px`);
  entrance.style.setProperty("--scroll-cue-opacity", opacity);
  entrance.style.setProperty("--scroll-cue-visibility", opacity === 0 ? "hidden" : "visible");
}

function scheduleCoverUpdate() {
  if (coverFrame === undefined) coverFrame = requestAnimationFrame(updateCover);
}

window.addEventListener("scroll", scheduleCoverUpdate, { passive: true });
window.addEventListener("resize", scheduleCoverUpdate);
window.addEventListener("pageshow", scheduleCoverUpdate);
coverMotion.addEventListener("change", scheduleCoverUpdate);
document.fonts.ready.then(scheduleCoverUpdate);
scheduleCoverUpdate();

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
