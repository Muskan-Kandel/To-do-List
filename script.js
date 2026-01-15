// retrieve todo from local storage

//js variable

//local storage only stores strings
//json.parse converts string to array from items in local storage
let todo = JSON.parse(localStorage.getItem("todo")) || [];
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const todoCount = document.getElementById("todoCount");

//query selector finds first element that matches the specified CSS selector
const addButton = document.querySelector(".btn");
const deleteButton = document.getElementById("deleteButton");

//initialize output

document.addEventListener("DOMContentLoaded", function() {

    addButton.addEventListener("click", addTask);
    todoInput.addEventListener("keydown", function(event)
    {
    if (event.key === "Enter") {
        event.preventDefault();
        addTask();
    }
    });
    deleteButton.addEventListener("click", deleteAllTasks);
    displayTasks();   
});

function addTask()
{
    const newTask = todoInput.value.trim();
    if (newTask !== "") {
        todo.push({
            text: newTask,
            disabled : false
        });
        saveToLocalStorage();
        todoInput.value = "";
        displayTasks();
    }

}

function deleteAllTasks()
{
   todo = [];
    saveToLocalStorage();   
    displayTasks(); 
}

// backtics for writing html code in js and ${} for inserting java script expressions
function displayTasks()
{
  todoList.innerHTML = "";  // empty the list
  todo.forEach((item, index) =>
    {
        const p = document.createElement("p");
        p.innerHTML =`
        <div class="todo-container">
            <input type="checkbox" class="todo-checkbox" 
            id="input${index}" ${item.disabled ? "checked" : ""}>
        
        <p id="todo-${index}" class="${item.disabled ? "disabled" : ""}" onclick="editTask(${index})">${item.text}</p>
        </div>
        `;

        p.querySelector(".todo-checkbox").addEventListener("change", ()=> {
           toggleTask(index); 
        });
        todoList.appendChild(p);
    }
  );
  activeTasks = todo.filter(items => !items.disabled);
  todoCount.textContent = activeTasks.length;
}

function saveToLocalStorage()
{
    localStorage.setItem("todo", JSON.stringify(todo));
}

function toggleTask(index)
{
    todo[index].disabled = !todo[index].disabled;
    saveToLocalStorage();
    displayTasks();
}

