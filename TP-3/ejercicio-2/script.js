/*
Consigna:
Trabajo Práctico 2 - JavaScript: Funciones, DOM/Eventos y LocalStorage.

Armar una lista de tareas (to-do list) que permita agregar, completar (tachar)
y eliminar tareas, y que se mantenga guardada al recargar la página.

• Actividad 1 - Funciones, DOM y eventos:
  - Escuchar el submit del <form> con preventDefault y crear agregarTodo(texto).
  - Crear renderTodos() que limpie la <ul> y recree un <li> por tarea
    con document.createElement.
  - Cada <li> debe tener un botón "Eliminar" (eliminarTodo(id)) y un click
    sobre el texto que tache/destache (toggleTodo(id)).

• Actividad 2 - LocalStorage:
  - Guardar el array con localStorage.setItem("todos", JSON.stringify(todos))
    en cada agregar/eliminar/completar.
  - Al cargar, leer con JSON.parse(localStorage.getItem("todos"))
    (o array vacío si no hay nada) y renderizar.
  - Probar: agregar tareas, recargar con F5 y verificar que persisten.
*/

// ===== Actividad 2: estado inicial =====
// Al cargar la página se recuperan las tareas guardadas.
// Si no hay nada en localStorage, JSON.parse(null) devuelve null y se usa [].
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Guarda el estado actual en localStorage y vuelve a renderizar la lista
const guardarTodos = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
};

// ===== Referencias al DOM =====
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const lista = document.getElementById("todo-list");

// ===== Actividad 1: render desde el estado =====
const renderTodos = () => {
    // Se limpia la lista para volver a dibujarla desde cero
    lista.innerHTML = "";

    // Se crea un <li> por cada tarea del array
    todos.forEach((todo) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = todo.texto;

        // Si la tarea está completada, se muestra tachada
        if (todo.completada) {
            span.style.textDecoration = "line-through";
        }

        // Click sobre el texto: alterna completada / no completada
        span.addEventListener("click", () => toggleTodo(todo.id));

        // Botón para eliminar la tarea
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.addEventListener("click", () => eliminarTodo(todo.id));

        // Se arma el <li> y se agrega a la lista
        li.appendChild(span);
        li.appendChild(document.createTextNode(" "));
        li.appendChild(btnEliminar);
        lista.appendChild(li);
    });
};

// Agrega una tarea nueva al estado
const agregarTodo = (texto) => {
    // Date.now() genera un id único para cada tarea
    todos.push({ id: Date.now(), texto, completada: false });
    guardarTodos();
};

// Elimina una tarea filtrando el array por id
const eliminarTodo = (id) => {
    todos = todos.filter((todo) => todo.id !== id);
    guardarTodos();
};

// Alterna el estado completada de una tarea
const toggleTodo = (id) => {
    const todo = todos.find((todo) => todo.id === id);

    if (todo) {
        todo.completada = !todo.completada;
        guardarTodos();
    }
};

// ===== Evento submit del formulario =====
form.addEventListener("submit", (evento) => {
    // Evita que el formulario recargue la página
    evento.preventDefault();

    const texto = input.value.trim();

    // Solo se agrega si hay texto
    if (texto) {
        agregarTodo(texto);
        input.value = ""; // se limpia el campo
    }
});

// Primer render al cargar la página
renderTodos();
