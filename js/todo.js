// =====================================
// TechNova Solution Todo Dashboard
// =====================================

// ===============================
// Elements
// ===============================

const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");
const searchTask = document.getElementById("searchTask");

const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");

const clearCompleted =
    document.getElementById("clearCompleted");

const clearAll =
    document.getElementById("clearAll");

const emptyState =
    document.getElementById("emptyState");

const toast =
    document.getElementById("toast");

const filterButtons =
    document.querySelectorAll(".filter-btn");

// Statistics

const totalTasks =
    document.getElementById("totalTasks");

const completedTasks =
    document.getElementById("completedTasks");

const pendingTasks =
    document.getElementById("pendingTasks");

const progressFill =
    document.getElementById("progressFill");

const progressText =
    document.getElementById("progressText");

// ===============================
// Variables
// ===============================

let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// ===============================
// Save
// ===============================

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

// ===============================
// Toast
// ===============================

function showToast(message){

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

// ===============================
// Statistics
// ===============================

function updateStats(){

    const total = tasks.length;

    const completed =
        tasks.filter(task=>task.completed).length;

    const pending =
        total - completed;

    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

    taskCount.textContent =
        `${total} Task${total!=1?"s":""}`;

    let percent = 0;

    if(total>0){

        percent =
            Math.round(
                (completed/total)*100
            );

    }

    progressFill.style.width =
        percent + "%";

    progressText.textContent =
        percent + "% Completed";

}

// ===============================
// Search
// ===============================

searchTask.addEventListener("keyup",()=>{

    displayTasks();

});

// ===============================
// Empty State
// ===============================

function updateEmptyState(filtered){

    if(filtered.length===0){

        emptyState.style.display="block";

    }

    else{

        emptyState.style.display="none";

    }

}
// ===============================
// Display Tasks
// ===============================

function displayTasks(){

    taskList.innerHTML = "";

    let filtered = tasks.filter(task=>{

        let filterMatch = true;

        if(currentFilter==="active")
            filterMatch = !task.completed;

        else if(currentFilter==="completed")
            filterMatch = task.completed;

        let searchMatch =
            task.text.toLowerCase()
            .includes(searchTask.value.toLowerCase());

        return filterMatch && searchMatch;

    });

    updateEmptyState(filtered);

    filtered.forEach(task=>{

        const li = document.createElement("li");

        li.className =
            task.completed
            ? "task-item completed"
            : "task-item";

        li.innerHTML = `

        <div class="task-info">

            <h3>${task.text}</h3>

            <p>

                <strong>Priority:</strong>

                <span class="priority ${task.priority.toLowerCase()}">

                    ${task.priority}

                </span>

            </p>

            <p>

                <strong>Due:</strong>

                ${task.dueDate || "No Due Date"}

            </p>

        </div>

        <div class="task-actions">

            <button class="complete-btn">

                <i class="fa-solid fa-check"></i>

            </button>

            <button class="edit-btn">

                <i class="fa-solid fa-pen"></i>

            </button>

            <button class="delete-btn">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        // Complete

        li.querySelector(".complete-btn").onclick=()=>{

            task.completed = !task.completed;

            saveTasks();

            updateStats();

            displayTasks();

            showToast("Task Updated");

        };

        // Edit

        li.querySelector(".edit-btn").onclick=()=>{

            const updated =
                prompt(
                    "Edit Task",
                    task.text
                );

            if(updated && updated.trim()!==""){

                task.text =
                    updated.trim();

                saveTasks();

                displayTasks();

                showToast("Task Edited");

            }

        };

        // Delete

        li.querySelector(".delete-btn").onclick=()=>{

            if(confirm("Delete this task?")){

                tasks =
                    tasks.filter(
                        t=>t.id!==task.id
                    );

                saveTasks();

                updateStats();

                displayTasks();

                showToast("Task Deleted");

            }

        };

        taskList.appendChild(li);

    });

    updateStats();

}

// ===============================
// Add Task
// ===============================

function addTask(){

    const value =
        taskInput.value.trim();

    if(value===""){

        showToast("Enter Task");

        return;

    }

    tasks.push({

        id:Date.now(),

        text:value,

        priority:priorityInput.value,

        dueDate:dueDateInput.value,

        completed:false

    });

    taskInput.value="";

    priorityInput.value="Medium";

    dueDateInput.value="";

    saveTasks();

    updateStats();

    displayTasks();

    showToast("Task Added");

}
// ===============================
// Events
// ===============================

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        addTask();

    }

});

// ===============================
// Filters
// ===============================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});

// ===============================
// Clear Completed
// ===============================

clearCompleted.addEventListener("click", () => {

    const completed =
        tasks.filter(task => task.completed).length;

    if (completed === 0) {

        showToast("No completed tasks");

        return;

    }

    if (confirm("Clear all completed tasks?")) {

        tasks = tasks.filter(task => !task.completed);

        saveTasks();

        updateStats();

        displayTasks();

        showToast("Completed Tasks Removed");

    }

});

// ===============================
// Clear All
// ===============================

clearAll.addEventListener("click", () => {

    if (tasks.length === 0) {

        showToast("No Tasks Available");

        return;

    }

    if (confirm("Delete all tasks?")) {

        tasks = [];

        saveTasks();

        updateStats();

        displayTasks();

        showToast("All Tasks Deleted");

    }

});

// ===============================
// Initial Load
// ===============================

updateStats();

displayTasks();
// =====================
// Dark Mode
// =====================

const themeToggle =
document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

    themeToggle.innerHTML=
    '<i class="fa-solid fa-sun"></i>';

}

themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML=
        '<i class="fa-solid fa-sun"></i>';

    }

    else{

        localStorage.setItem("theme","light");

        themeToggle.innerHTML=
        '<i class="fa-solid fa-moon"></i>';

    }

});