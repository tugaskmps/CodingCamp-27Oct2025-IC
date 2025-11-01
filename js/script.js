const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const todoTable = document.getElementById("todoTable");
const filterInput = document.getElementById("filterInput");
const filterBtn = document.getElementById("filterBtn");
const resetBtn = document.getElementById("resetBtn");

let todos = [];

function renderTodos(list = todos) {
  todoTable.innerHTML = "";

  if (list.length === 0) {
    todoTable.innerHTML = `<tr><td colspan="5" class="empty">No task found</td></tr>`;
    return;
  }

  list.forEach((todo, index) => {
    const row = document.createElement("tr");

    const statusBtnLabel = todo.done ? "Mark Pending" : "Mark Done";

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td class="${todo.done ? 'done' : 'pending'}">
        ${todo.done ? "Done" : "Pending"}
      </td>
      <td>
        <button onclick="toggleStatus(${index})">${statusBtnLabel}</button>
        <button onclick="deleteTodo(${index})" class="delete-btn">Delete</button>
      </td>
    `;
    todoTable.appendChild(row);
  });
}

// ✅ Validasi input
function validateInput(task, date) {
  if (!task) {
    alert("Please enter a task!");
    taskInput.focus();
    return false;
  }
  if (!date) {
    alert("Please choose a due date!");
    dateInput.focus();
    return false;
  }
  return true;
}

// ➕ Tambah task
function addTodo() {
  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!validateInput(task, date)) return;

  todos.push({ task, date, done: false });
  taskInput.value = "";
  dateInput.value = "";
  renderTodos();
}

// ❌ Hapus satu task
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// 🧹 Hapus semua
function deleteAll() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    todos = [];
    renderTodos();
  }
}

// ✅ Toggle status
function toggleStatus(index) {
  todos[index].done = !todos[index].done;
  renderTodos();
}

// 🔍 Filter
function filterTodos() {
  const keyword = filterInput.value.trim().toLowerCase();
  const filtered = todos.filter(todo =>
    todo.task.toLowerCase().includes(keyword)
  );
  renderTodos(filtered);
}

// 🔄 Reset filter
function resetFilter() {
  filterInput.value = "";
  renderTodos();
}

// Event listeners
addBtn.addEventListener("click", addTodo);
deleteAllBtn.addEventListener("click", deleteAll);
filterBtn.addEventListener("click", filterTodos);
resetBtn.addEventListener("click", resetFilter);
