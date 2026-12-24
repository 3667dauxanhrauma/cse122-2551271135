const tasks = [
  { name: "Đọc chương HTML5 cơ bản", done: true },
  { name: "Làm bài tập CSS Grid", done: false },
  { name: "Quay video OBS nộp bài", done: false }
];
const list = document.querySelector("ul");
const input = document.querySelector("form input");

function updateCount() {
  const remaining = tasks.filter(task => !task.done).length;
  document.querySelector("footer").textContent = "Còn " + remaining + " việc chưa hoàn thành";
}

function addRow(task) {
  const row = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  row.classList.toggle("done", task.done);
  const name = document.createElement("span");
  name.textContent = task.name;
  label.append(checkbox, name);
  checkbox.addEventListener("change", () => {
    task.done = checkbox.checked;
    row.classList.toggle("done", task.done);
    updateCount();
  });

  const remove = document.createElement("button");
  remove.textContent = "Xoá";
  remove.setAttribute("aria-label", "Xoá " + task.name);
  remove.addEventListener("click", () => {
    tasks.splice(tasks.indexOf(task), 1);
    row.remove();
    updateCount();
  });
  row.append(label, remove);
  list.append(row);
}

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = input.value.trim();
  if (!name) return;
  const task = { name, done: false };
  tasks.push(task);
  addRow(task);
  input.value = "";
  input.focus();
  updateCount();
});

tasks.forEach(addRow);
updateCount();
