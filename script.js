const form = document.querySelector("form");
const fields = form.elements;
const error = document.getElementById("error");
const weekday = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function showDate(date) {
  document.getElementById("year").textContent = date.getFullYear();
  document.getElementById("month").textContent = "Tháng " + (date.getMonth() + 1);
  document.getElementById("day").textContent = date.getDate();
  document.getElementById("weekday").textContent = weekday.format(date);
}

function updateGreeting() {
  const hour = new Date().getHours();
  let message = "Chào buổi sáng!";
  if (hour >= 18) {
    message = "Chào buổi tối!";
  } else if (hour >= 12) {
    message = "Chào buổi chiều!";
  }
  document.getElementById("greeting").textContent = message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const day = fields.day.valueAsNumber;
  const month = fields.month.valueAsNumber;
  const year = fields.year.valueAsNumber;
  const date = new Date(year, month - 1, day);

  // JavaScript hiểu năm 0–99 là 1900–1999 khi gọi hàm khởi tạo.
  if (year < 100) {
    date.setFullYear(year, month - 1, day);
  }

  // Date tự chuyển ngày vượt giới hạn sang tháng tiếp theo.
  if (date.getMonth() !== month - 1 || date.getDate() !== day) {
    error.textContent = "Ngày này không tồn tại. Bạn hãy kiểm tra lại ngày, tháng và năm.";
    fields.day.focus();
    return;
  }

  error.textContent = "";
  showDate(date);
  updateGreeting();
});

form.addEventListener("input", () => {
  error.textContent = "";
});

const today = new Date();
fields.day.value = today.getDate();
fields.month.value = today.getMonth() + 1;
fields.year.value = today.getFullYear();
showDate(today);
updateGreeting();
setInterval(updateGreeting, 60000);
