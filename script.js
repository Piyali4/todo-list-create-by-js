const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");
const taskCount = document.getElementById("task-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clear-completed");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function createTodoItem(todo) {
  const li = document.createElement("li");
  li.className = `todo-item ${todo.completed ? "completed" : ""}`;
  li.dataset.id = todo.id;

  const left = document.createElement("div");
  left.className = "todo-left";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;

  const text = document.createElement("span");
  text.className = "todo-text";
  text.textContent = todo.text;

  checkbox.addEventListener("change", () => {
    todos = todos.map((item) =>
      item.id === todo.id ? { ...item, completed: checkbox.checked } : item
    );
    saveTodos();
    renderTodos();
  });

  left.append(checkbox, text);

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    todos = todos.filter((item) => item.id !== todo.id);
    saveTodos();
    renderTodos();
  });

  li.append(left, deleteBtn);
  return li;
}

function getFilteredTodos() {
  if (currentFilter === "active") {
    return todos.filter((todo) => !todo.completed);
  }
  if (currentFilter === "completed") {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}

function updateStats() {
  const activeCount = todos.filter((todo) => !todo.completed).length;
  taskCount.textContent = `${activeCount} task(s) left`;
}

function toggleEmptyState(visible) {
  emptyState.style.display = visible ? "block" : "none";
}

function renderTodos() {
  list.innerHTML = "";
  const filtered = getFilteredTodos();

  filtered.forEach((todo) => {
    list.appendChild(createTodoItem(todo));
  });

  toggleEmptyState(filtered.length === 0);
  updateStats();
}

function setFilter(filterType) {
  currentFilter = filterType;
  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filterType);
  });
  renderTodos();
}

function clearCompletedTodos() {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  renderTodos();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.unshift({
    id: Date.now().toString(),
    text,
    completed: false,
  });

  input.value = "";
  saveTodos();
  renderTodos();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setFilter(button.dataset.filter);
  });
});

clearCompletedBtn.addEventListener("click", clearCompletedTodos);
renderTodos();
