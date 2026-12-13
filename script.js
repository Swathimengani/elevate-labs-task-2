
// Selecting HTML elements
const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const pendingCount = document.getElementById("pending-count");

const emptyMessage = document.getElementById("empty-message");
const errorMessage = document.getElementById("error-message");
const clearCompletedButton = document.getElementById("clear-completed");

// Array to store tasks
let tasks = [];

// Add a new task
function addTask(taskName) {

    const task = {
        id: Date.now(),
        text: taskName,
        completed: false
    };

    tasks.push(task);

    renderTasks();
}

// Display tasks on the page
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const listItem = document.createElement("li");
        listItem.classList.add("task-item");

        if (task.completed) {
            listItem.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("task-checkbox");
        checkbox.checked = task.completed;
        checkbox.setAttribute(
            "aria-label",
            "Mark task as completed"
        );

        // Task text
        const taskText = document.createElement("span");
        taskText.classList.add("task-text");
        taskText.textContent = task.text;

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-button");
        deleteButton.setAttribute("aria-label", "Delete task");

        // Append elements
        listItem.appendChild(checkbox);
        listItem.appendChild(taskText);
        listItem.appendChild(deleteButton);

        taskList.appendChild(listItem);

        // Mark task complete or incomplete
        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            renderTasks();
        });

        // Delete task
        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            renderTasks();
        });

    });

    updateCounts();
}

// Update task counters
function updateCounts() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;

    emptyMessage.style.display =
        total === 0 ? "block" : "none";
}

// Handle form submission
todoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        errorMessage.textContent = "Please enter a task!";
        taskInput.focus();
        return;
    }

    errorMessage.textContent = "";

    addTask(taskName);

    taskInput.value = "";
    taskInput.focus();

});

// Clear all completed tasks
clearCompletedButton.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {
        return !task.completed;
    });

    renderTasks();
});

// Initial UI update
renderTasks();
