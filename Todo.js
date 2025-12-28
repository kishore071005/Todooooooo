checkAuth();

const user = localStorage.getItem("loggedInUser");
const taskKey = `tasks_${user}`;

let tasks = JSON.parse(localStorage.getItem(taskKey)) || [];

/* SAVE */
function save() {
  localStorage.setItem(taskKey, JSON.stringify(tasks));
  render();
}

/* ADD */
function addTask() {
  const input = document.getElementById("task-input");
  const text = input.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  input.value = "";
  save();
}

/* TOGGLE COMPLETE */
function toggleTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  save();
}

/* DELETE */
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
}

/* EDIT */
function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newText = prompt("Edit task", task.text);
  if (newText && newText.trim()) {
    task.text = newText.trim();
    save();
  }
}

/* RENDER */
function render() {
  const list = document.getElementById("task-list");
  const count = document.getElementById("task-count");

  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? "checked" : ""}>
        <span>${task.text}</span>
      </div>
      <div class="task-actions">
        <button onclick="editTask(${task.id})">✏️</button>
        <button onclick="deleteTask(${task.id})">🗑️</button>
      </div>
    `;

    li.querySelector("input")
      .addEventListener("change", () => toggleTask(task.id));

    list.appendChild(li);
  });

  const remaining = tasks.filter(t => !t.completed).length;
  count.textContent = `${remaining} task${remaining !== 1 ? "s" : ""} remaining`;
}

/* EVENTS */
document.getElementById("add-btn").addEventListener("click", addTask);
document.getElementById("task-input")
  .addEventListener("keypress", e => e.key === "Enter" && addTask());

/* DARK MODE */
const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark"));
});

if (localStorage.getItem("theme") === "true") {
  document.body.classList.add("dark");
}

/* INIT */
render();
