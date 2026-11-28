/*
Consigna:
Trabajo Práctico 1 - JavaScript: Fundamentos del lenguaje.

Resolver ocho ejercicios en script.js y mostrar cada resultado con console.log
(consola del navegador, F12). Sin CSS: el objetivo es el lenguaje.

• Actividad 1 - Introducción y datos / variables:
  - Ej. 1: declarar un string, un number, un boolean, un array y un object,
    y mostrarlos con console.log.
  - Ej. 2: usar typeof sobre cada variable para imprimir su tipo.
  - Ej. 3: declarar una const y comentar (o probar) qué pasa si se reasigna.

• Actividad 2 - Operadores, condicionales y bucles:
  - Ej. 4: con dos números, mostrar suma, resta, multiplicación, división y módulo.
  - Ej. 5: comparar "5" == 5 contra "5" === 5 (y otro caso) con console.log.
  - Ej. 6: con if/else, verificar si un número es par o impar usando el módulo.
  - Ej. 7: con un bucle for, recorrer un array e imprimir cada elemento con su índice.
  - Ej. 8: con un bucle while, imprimir los números del 1 al 5.
*/

// ===== Actividad 1 =====

// Ejercicio 1: variables de distintos tipos
let nombre = "Juan"; // string (texto)
let edad = 30; // number (número)
let esEstudiante = true; // boolean (verdadero/falso)
let hobbies = ["leer", "correr", "programar"]; // array (lista)
let direccion = { calle: "Calle Falsa", numero: 123 }; // object (objeto)

console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("Es estudiante:", esEstudiante);
console.log("Hobbies:", hobbies);
console.log("Dirección:", direccion);

// Ejercicio 2: typeof devuelve el tipo de cada valor
console.log("Tipo de variable en nombre:", typeof nombre);
console.log("Tipo de variable en edad:", typeof edad);
console.log("Tipo de variable en esEstudiante:", typeof esEstudiante);
console.log("Tipo de variable en hobbies:", typeof hobbies); // "object": los arrays son objetos
console.log("Tipo de variable en direccion:", typeof direccion);

// Ejercicio 3: una const no se puede reasignar
const PI = 3.14159; // constante
// PI = 3.14; // Esto causaría un error: "Assignment to constant variable"

// ===== Actividad 2 =====

// Ejercicio 4: operadores aritméticos con dos números
const num1 = 5;
const num2 = 3;

console.log("Suma:", num1 + num2);
console.log("Resta:", num1 - num2);
console.log("Multiplicación:", num1 * num2);
console.log("División:", num1 / num2);
console.log("Módulo (resto):", num1 % num2);

// Ejercicio 5: == compara solo el valor, === compara valor y tipo
console.log('Comparación ==:', 5 == "5"); // true (convierte el string a número)
console.log('Comparación ===:', 5 === "5"); // false (distinto tipo)
console.log("Comparación ==:", 0 == false); // true
console.log("Comparación ===:", 0 === false); // false

// Ejercicio 6: par o impar usando el módulo
let numero = 7;

if (numero % 2 === 0) {
    console.log(numero + " es par.");
} else {
    console.log(numero + " es impar.");
}

// Ejercicio 7: recorrer un array con for e imprimir elemento + índice
let frutas = ["manzana", "banana", "sandía", "naranja"];

for (let i = 0; i < frutas.length; i++) {
    console.log("Índice " + i + ":", frutas[i]);
}

// Ejercicio 8: contar del 1 al 5 con while
let contador = 1;

while (contador <= 5) {
    console.log("Contador:", contador);
    contador++; // incremento para que el bucle no sea infinito
}
