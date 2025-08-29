const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="deleteBtn"></button>
    `;

    //Mark as done when clicking a text
    li.querySelector("span").addEventListener("click", function() {
        this.classList.toggle("done");

    });

    //Delete task
    li.querySelector(".deleteBtn").addEventListener("click", function() {
        li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = ""; //clear input
          
    
      



      
    
    
}