/*
Consigna:
Trabajo Práctico 2 - TypeScript + Vite: Consumo de API tipado.

Consumir The Simpsons API (misma lógica que el TP3 de JS) pero con TypeScript,
organizando el código por responsabilidad.

• src/types/personaje.ts:
  - interface Personaje: id, age, birthdate, gender, name, occupation,
    portrait_path, phrases y status.
  - interface RespuestaPersonajes: count, next (string | null), prev
    (string | null), pages y results (Personaje[]).

• src/api/personajes.ts:
  - obtenerPersonajes(): fetch a la API, tipar el .json() como
    RespuestaPersonajes y devolver Promise<Personaje[]> (datos.results).

• src/main.ts:
  - Importar obtenerPersonajes y el tipo Personaje.
  - crearTarjeta(personaje: Personaje): HTMLDivElement con imagen, nombre,
    ocupación, estado y edad.
  - mostrarPersonajes(personajes: Personaje[]): void, agregando cada tarjeta
    a #personajes.
  - Al iniciar, pasarle el resultado de obtenerPersonajes() a mostrarPersonajes().
*/

import './style.css'
import { obtenerPersonajes } from './api/personajes'
import type { Personaje } from './types/personaje'

const URL_IMAGENES = 'https://cdn.thesimpsonsapi.com/500'

// El '!' le asegura a TypeScript que el elemento existe en el HTML.
const contenedor = document.querySelector<HTMLDivElement>('#personajes')!

// ===== Creación de una tarjeta =====
const crearTarjeta = (personaje: Personaje): HTMLDivElement => {
  const card = document.createElement('div');
  card.className = 'personaje-card';

  // La imagen se arma concatenando la base del CDN con portrait_path
  card.innerHTML = `
    <img src="${URL_IMAGENES}${personaje.portrait_path}" alt="${personaje.name}" />
    <h2>${personaje.name}</h2>
    <p><strong>Ocupación:</strong> ${personaje.occupation}</p>
    <p><strong>Estado:</strong> ${personaje.status}</p>
    <p><strong>Edad:</strong> ${personaje.age ?? "Sin datos"}</p>
  `;

  return card;
};

// ===== Render de todos los personajes =====
const mostrarPersonajes = (personajes: Personaje[]): void => {
  // Se limpia el contenedor antes de volver a dibujar
  contenedor.innerHTML = '';

  personajes.forEach((personaje) => {
    const tarjeta = crearTarjeta(personaje);
    contenedor.appendChild(tarjeta);
  });
};

// ===== Inicio de la aplicación =====
const iniciar = async (): Promise<void> => {
  const personajes = await obtenerPersonajes();
  mostrarPersonajes(personajes);
};

iniciar();
