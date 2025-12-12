let todo = [];

function addTodo() {
    const todoInput = document.getElementById("todo-input");
    const todoDate = document.getElementById("todo-date");

    if (todoInput.value === "" || todoDate.value === "") {
        alert("Please fill in both the todo item and the date.");
    } else {
        const todoObj = {
            task: todoInput.value,
            date: todoDate.value
        }

        todo.push(todoObj);

        renderTodos();

        todoInput.value = "";
        todoDate.value = "";
    }
}

function resetTodos() {
    todo = [];

    renderTodos();
}

function renderTodos() {
    const todoList = document.getElementById('todo-list');

    todoList.innerHTML = '';

    todo.forEach((todo, _) => {
        todoList.innerHTML += `
        <li>
            <p class="text-2xl">${todo.task} <span class="text-sm text-gray-500">(${todo.date})</span></p>
            <hr />
        </li>`;
    });
}

function filterTodos() { }