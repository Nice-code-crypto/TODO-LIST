let todos = [];

function renderTodos() {
  const todoList = document.getElementById("todoList");
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = todo.done ? "done" : "";
    li.innerHTML = `
            <span>${todo.text}</span>
            <button class="done-btn" onclick="markdone(${index})">
                ${todo.done ? "Undo" : "Done"}
            </button>
        `;
    todoList.appendChild(li);
  });
}

function addTodo() {
  const todoInput = document.getElementById("todoInput");
  const newTodo = todoInput.value.trim();

  if (newTodo) {
    todos.push({ text: newTodo, done: false });
    todoInput.value = "";
    renderTodos();
  }
}

function markdone(index) {
  todos[index].done = !todos[index].done;
  renderTodos();
}

document.getElementById("addBtn").addEventListener("click", addTodo);
renderTodos();
