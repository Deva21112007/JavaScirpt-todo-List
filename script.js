const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filters = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// Save tasks in localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.dataset.id = task.id;

        li.innerHTML = `
            <input type="checkbox"
                data-action="toggle"
                ${task.completed ? "checked" : ""}>

            <span class="task-text">${escapeHTML(task.text)}</span>

            <div class="actions">
                <button class="edit" data-action="edit">Edit</button>
                <button class="delete" data-action="delete">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    taskCount.textContent =
        `Total: ${tasks.length} | Completed: ${
            tasks.filter(task => task.completed).length
        }`;
}

// Safely display user-entered text
function escapeHTML(text) {
    return text.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Add task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    displayTasks();
}

// Add button event
addBtn.addEventListener("click", addTask);

// Enter key event
taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Event delegation for task actions
taskList.addEventListener("click", event => {
    const li = event.target.closest("li");

    if (!li) return;

    const id = Number(li.dataset.id);
    const action = event.target.dataset.action;

    if (action === "delete") {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (action === "edit") {
        const task = tasks.find(task => task.id === id);

        const newText = prompt("Edit your task:", task.text);

        if (newText !== null && newText.trim() !== "") {
            task.text = newText.trim();
        }
    }

    saveTasks();
    displayTasks();
});

// Mark task completed
taskList.addEventListener("change", event => {
    if (event.target.dataset.action === "toggle") {
        const li = event.target.closest("li");
        const id = Number(li.dataset.id);

        const task = tasks.find(task => task.id === id);

        task.completed = event.target.checked;

        saveTasks();
        displayTasks();
    }
});

// Filter tasks
filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();
    });
});

// Load saved tasks
displayTasks();
// Display Current Date
const dateElement = document.getElementById("currentDate");

dateElement.textContent = new Date().toDateString();
// Clear All Tasks
clearAllBtn.addEventListener("click", () => {

    if (tasks.length === 0) {
        alert("No tasks to clear!");
        return;
    }

    const confirmClear = confirm("Are you sure you want to delete all tasks?");

    if (confirmClear) {
        tasks = [];

        saveTasks();
        displayTasks();

        alert("All tasks deleted successfully!");
    }
});
// Dark Mode Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }
});