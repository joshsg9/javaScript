const inTarea = document.getElementById("task-input");
const btAgregar = document.getElementById("add-task-btn");
const ulListaTareas = document.getElementById("task-list");

function saveTasks() {
  const tareas = document.querySelectorAll(".task-item");
  const tareasArray = [];

  tareas.forEach(tarea => {
    tareasArray.push(tarea.firstChild.textContent);
  });

  localStorage.setItem("tasks", JSON.stringify(tareasArray));
}

function createTaskElement(taskText) {
  const elemento = document.createElement("li");
  elemento.textContent = taskText;
  elemento.className = "task-item";

  const boton = document.createElement("button");
  boton.textContent = "Eliminar";
  boton.className = "delete-btn";

  boton.addEventListener("click", () => {
    elemento.remove();
    saveTasks(); 
  });

  elemento.appendChild(boton);

  ulListaTareas.appendChild(elemento);

  saveTasks();
}

btAgregar.addEventListener("click", () => {
  const texto = inTarea.value.trim();

  if (texto !== "") {
    createTaskElement(texto);
    inTarea.value = "";
  }
});

function loadTasks() {
  const tareasGuardadas = localStorage.getItem("tasks");

  if (tareasGuardadas) {
    const tareasArray = JSON.parse(tareasGuardadas);

    tareasArray.forEach(tarea => {
      createTaskElement(tarea);
    });
  }
}

loadTasks();