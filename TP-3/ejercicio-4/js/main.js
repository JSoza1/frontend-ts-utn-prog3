/*
Consigna:
Trabajo Práctico Integrador - JavaScript (Food Store dinámico).

Transformar la maqueta estática de Food Store en una aplicación dinámica:
eliminar el contenido hardcodeado del HTML y generarlo desde JavaScript
usando arrays, objetos, funciones y manipulación del DOM.

• data.js:
  - Un array de strings con las categorías.
  - Un array de objetos con los productos (mínimo 4): id, nombre, descripcion,
    precio, imagen y categoria.

• main.js:
  - cargarCategorias(): recorrer el array y crear un <li> con un <a> por
    categoría dentro de #lista-categorias.
  - cargarProductos(): recorrer los productos con forEach, crear un <article>
    con template strings (imagen, nombre, descripción y precio) y agregarlo
    a #contenedor-productos.
  - El botón "Agregar" debe mostrar un mensaje (alert) con el producto elegido.

• Requisitos:
  - Usar const para arrays y funciones.
  - Mantener las etiquetas semánticas (<article>, <h3>, <p>, <button>).
  - Sin errores en la consola (F12).
*/

// ===== Referencias a los contenedores del DOM =====
const listaCategorias = document.getElementById("lista-categorias");
const contenedorProductos = document.getElementById("contenedor-productos");

// ===== Función para cargar las categorías =====
const cargarCategorias = () => {
    // Se recorre el array de categorías definido en data.js
    categorias.forEach((categoria) => {
        // Por cada categoría se crea un <li> con un enlace adentro
        const li = document.createElement("li");
        li.innerHTML = `<a href="#">${categoria}</a>`;

        // Se inserta en el contenedor
        listaCategorias.appendChild(li);
    });
};

// ===== Función para cargar los productos =====
const cargarProductos = () => {
    // Se recorre el array de productos definido en data.js
    productos.forEach((producto) => {
        // Por cada producto se crea un <article>
        const article = document.createElement("article");

        // Template strings para maquetar el contenido interno
        article.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion}</p>
            <p>Precio: <strong>$${producto.precio}</strong></p>
            <button class="btn-agregar">Agregar</button>
        `;

        // Se busca el botón dentro del article recién creado
        const boton = article.querySelector(".btn-agregar");

        // Al hacer click, se muestra un mensaje con el producto elegido
        boton.addEventListener("click", () => {
            alert(`¡Agregaste ${producto.nombre} al carrito por $${producto.precio}!`);
        });

        // Se agrega el article al contenedor principal
        contenedorProductos.appendChild(article);
    });
};

// ===== Inicio: se renderiza todo al cargar la página =====
cargarCategorias();
cargarProductos();
