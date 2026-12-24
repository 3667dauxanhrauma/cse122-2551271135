const clock = document.querySelector("time");
const digits = document.querySelectorAll(".digit");
const greeting = document.getElementById("greeting");

function showPair(value, start) {
  const tens = Math.floor(value / 10);
  const units = value % 10;
  digits[start].src = "images/0" + tens + ".gif";
  digits[start + 1].src = "images/0" + units + ".gif";
}

function updateClock() {
  const now = new Date();
  const hour = now.getHours();
  showPair(hour, 0);
  showPair(now.getMinutes(), 2);
  showPair(now.getSeconds(), 4);
  clock.dateTime = now.toTimeString().slice(0, 8);
  clock.setAttribute("aria-label", clock.dateTime);

  if (hour < 12) {
    greeting.textContent = "Chào buổi sáng";
  } else if (hour < 18) {
    greeting.textContent = "Chào buổi chiều";
  } else {
    greeting.textContent = "Chào buổi tối";
  }
}

updateClock();
setInterval(updateClock, 1000);
