const blessing = document.querySelector("#blessing");
const blessingMessage = document.querySelector("#blessing-message");

blessing.hidden = false;
blessing.addEventListener("click", () => {
  blessing.disabled = true;
  const illustration = document.querySelector("#ceremony-art");
  illustration.src = "assets/ceremony.webp";
  illustration.alt = "Shathin placing the wedding garland around Madhuri";
  blessingMessage.textContent = "Thank you for blessing the couple.";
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
