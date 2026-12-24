const toggle = document.querySelector("button");
const statusLine = document.querySelector('[role="status"]');

toggle.addEventListener("click", () => {
  const dark = document.body.classList.toggle("toi");
  toggle.setAttribute("aria-checked", String(dark));
  const mode = dark ? "TỐI" : "SÁNG";
  statusLine.textContent = "Đây là giao diện ở chế độ " + mode + " (đang bật).";
});
