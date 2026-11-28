/*
Consigna:
Trabajo Práctico 1 - TypeScript + Vite: Tipar elementos del DOM.

Armar un contador que sume y reste con dos botones, tipando los elementos
del DOM en src/main.ts.

• En index.html (HTML directo, sin TS):
  - Un elemento #valor (ej. <p id="valor">0</p>).
  - Un botón #btn-sumar y un botón #btn-restar.

• En src/main.ts (enganchar y tipar):
  - Seleccionar #valor como HTMLParagraphElement y los botones como
    HTMLButtonElement con document.querySelector<T>().
  - Declarar contador: number.
  - En el click de cada botón, sumar o restar 1 y actualizar el textContent
    del valor.
*/

import './style.css'

// ===== Selección y tipado de los elementos del DOM =====
// El genérico <HTMLParagraphElement> le dice a TypeScript qué tipo de elemento es.
const valor = document.querySelector<HTMLParagraphElement>("#valor");
const botonSumar = document.querySelector<HTMLButtonElement>("#btn-sumar");
const botonRestar = document.querySelector<HTMLButtonElement>("#btn-restar");

// Estado tipado: el contador siempre es un número
let contador: number = 0;

// ===== Actualización de la vista =====
// La vista siempre refleja el valor del estado.
const actualizarValor = (): void => {
  if (valor) {
    valor.textContent = contador.toString();
  }
};

// ===== Eventos de los botones =====
// '?.' evita el error si el elemento no existe (es null).
botonSumar?.addEventListener("click", () => {
  contador++;
  actualizarValor();
});

botonRestar?.addEventListener("click", () => {
  contador--;
  actualizarValor();
});

// Primer render al cargar la página
actualizarValor();
