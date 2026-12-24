const form = document.querySelector("form");
const inputs = Array.from(form.querySelectorAll("input"));
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm");
const statusLine = document.querySelector('[role="status"]');

function getError(input) {
  const value = input.value;
  if (!value.trim()) return "Vui lòng điền thông tin.";
  if (input.id === "name" && value.trim().length < 2) return "Họ và tên cần ít nhất 2 ký tự.";
  if (input.id === "email") {
    const pattern = /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)+$/;
    if (!pattern.test(value) || input.validity.typeMismatch) {
      return "Email không hợp lệ. Ví dụ: an.nv@tlu.edu.vn";
    }
  }
  if (input === password && value.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự.";
  if (input === confirmPassword && value !== password.value) return "Mật khẩu nhập lại chưa khớp.";
  return "";
}

function validate(input) {
  const error = getError(input);
  input.classList.toggle("invalid", Boolean(error));
  input.classList.toggle("valid", !error);
  input.setAttribute("aria-invalid", String(Boolean(error)));
  document.getElementById(input.id + "-hint").textContent = error ? "✗ " + error : "✓ Hợp lệ";
  return !error;
}

form.addEventListener("input", (event) => {
  statusLine.textContent = "";
  validate(event.target);
  if (event.target === password && confirmPassword.hasAttribute("aria-invalid")) {
    validate(confirmPassword);
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const errors = inputs.filter(input => !validate(input));
  if (errors.length) {
    errors[0].focus();
    return;
  }
  statusLine.textContent = "Thông tin hợp lệ. Biểu mẫu thực hành chỉ kiểm tra dữ liệu trên máy.";
});
