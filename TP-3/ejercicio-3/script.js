/*
Consigna:
Trabajo Práctico 3 - JavaScript: Consumo de una API (Fetch).

Traer datos de The Simpsons API y mostrarlos como tarjetas, sin paginación,
buscador ni filtros.

• Actividad 1 - Fetch de la API:
  - Hacer fetch a https://thesimpsonsapi.com/api/characters dentro de una
    función async y convertir la respuesta con await response.json().
  - Mostrar el array results con console.log para confirmar que llegan los datos.

• Actividad 2 - Mostrar los personajes en el DOM:
  - Por cada personaje de results, crear un .personaje-card con imagen
    (URL_IMAGENES + portrait_path), nombre, ocupación, status y edad.
  - Agregar cada tarjeta al contenedor #personajes.
  - Darle un estilo de grilla básico con CSS.
*/

const URL_API = "https://thesimpsonsapi.com/api/characters";
const URL_IMAGENES = "https://cdn.thesimpsonsapi.com/500";

const contenedor = document.getElementById("personajes");

// ===== Actividad 1: traer los datos de la API =====
const obtenerPersonajes = async () => {
    try {
        // Se hace el pedido HTTP a la API
        const respuesta = await fetch(URL_API);

        // respuesta.ok es false si el servidor devuelve un error
        if (!respuesta.ok) {
            throw new Error("Error al cargar datos");
        }

        // Se convierte la respuesta a JSON (también es asincrónico)
        const datos = await respuesta.json();

        // Se verifica por consola que los datos llegaron
        console.log("Personajes obtenidos:", datos.results);

        // Se devuelve el array de personajes
        return datos.results;
    } catch (error) {
        console.error(error);
    }
};

// ===== Actividad 2: renderizar las tarjetas =====
const mostrarPersonajes = (personajes) => {
    // Se recorre el array y se crea una tarjeta por personaje
    personajes.forEach((personaje) => {
        const card = document.createElement("div");
        card.classList.add("personaje-card");

        // La imagen se arma concatenando la base del CDN con portrait_path
        card.innerHTML = `
            <img src="${URL_IMAGENES}${personaje.portrait_path}" alt="${personaje.name}">
            <h3>${personaje.name}</h3>
            <p>Ocupación: ${personaje.occupation}</p>
            <p>Status: ${personaje.status}</p>
            <p>Edad: ${personaje.age}</p>
        `;

        // Se agrega la tarjeta al contenedor
        contenedor.appendChild(card);
    });
};

// ===== Inicio de la aplicación =====
const iniciar = async () => {
    const personajes = await obtenerPersonajes();

    if (personajes) {
        mostrarPersonajes(personajes);
    }
};

iniciar();
