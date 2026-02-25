let addBtn = document.getElementById("add-btn");
let taskInput = document.getElementById("task-input");
let taskList = document.getElementById("task-list");

showTasks();

addBtn.addEventListener("click", function () {
    let task = taskInput.value;

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";
    showTasks();
});


function showTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${task} <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>`;
        taskList.appendChild(li);
    });
}

function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    showTasks();
}
