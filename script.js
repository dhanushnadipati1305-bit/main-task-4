let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function saveData() {

localStorage.setItem("tasks", JSON.stringify(tasks));

}

function addTask() {

let input = document.getElementById("taskInput");

let value = input.value.trim();

if (value === "") {

alert("Enter a Task");

return;

}

tasks.push({

id: Date.now(),

name: value,

completed: false

});

input.value = "";

saveData();

displayTasks();

}

function displayTasks() {

let list = document.getElementById("taskList");

list.innerHTML = "";

tasks.forEach(task => {

let li = document.createElement("li");

if(task.completed){

li.classList.add("completed");

}

li.innerHTML =

`

<span>${task.name}</span>

<div class="actions">

<button class="done"

onclick="completeTask(${task.id})">

<i class="fa-solid fa-check"></i>

</button>

<button class="edit"

onclick="editTask(${task.id})">

<i class="fa-solid fa-pen"></i>

</button>

<button class="delete"

onclick="deleteTask(${task.id})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

`;

list.appendChild(li);

});

}

function deleteTask(id){

tasks = tasks.filter(task => task.id != id);

saveData();

displayTasks();

}

function editTask(id){

let task = tasks.find(task => task.id == id);

let newTask = prompt("Edit Task", task.name);

if(newTask != null && newTask.trim()!=""){

task.name = newTask;

saveData();

displayTasks();

}

}

function completeTask(id){

let task = tasks.find(task => task.id == id);

task.completed = !task.completed;

saveData();

displayTasks();

}

function searchTask(){

let input = document.getElementById("searchBox").value.toLowerCase();

let list = document.querySelectorAll("#taskList li");

list.forEach(item=>{

if(item.innerText.toLowerCase().includes(input)){

item.style.display="flex";

}

else{

item.style.display="none";

}

});

}