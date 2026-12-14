
let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function() {

    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Create task text
    let span = document.createElement("span");
    span.innerText = task;

    // Create Edit button
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.addEventListener("click", function() {
        let updatedTask = prompt("Edit your task:", span.innerText);

        if (updatedTask !== null && updatedTask.trim() !== "") {
            span.innerText = updatedTask.trim();
        }
    });

    // Create Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", function() {
        li.remove();
    });

    // Add everything to list item-
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    input.value = "";

});
