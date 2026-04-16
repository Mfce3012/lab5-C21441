const input = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const list = document.querySelector("#taskList");
const counter = document.querySelector("#counter");


function updateCounter() {
    const tasks = list.children;
    let pendientes = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (!tasks[i].classList.contains("completed")) {
            pendientes++;
        }
    }

    counter.textContent = pendientes;
}


addBtn.addEventListener("click", () => {
    const text = input.value.trim();

  
    if (text === "") {
        alert("No puedes agregar una tarea vacía");
        return;
    }

  
    const li = document.createElement("li");
    const span = document.createElement("span");
    const completeBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    span.textContent = text;
    completeBtn.textContent = "Terminar";
    deleteBtn.textContent = "Eliminar";

    
    completeBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
        updateCounter();
    });

    // Eliminar tarea
    deleteBtn.addEventListener("click", () => {
        list.removeChild(li);
        updateCounter();
    });

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    list.appendChild(li);

    
    input.value = "";

    updateCounter();
});