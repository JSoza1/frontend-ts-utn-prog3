# 🌐 Programación 3 (Frontend)

¡Hola! Bienvenido/a a mi repositorio. Este es el espacio donde comparto todos mis avances, ejercicios y proyectos de la materia **Programación 3** de la Universidad Tecnológica Nacional (UTN). Ya la cursé, así que acá está reunido todo el trabajo que hice durante la materia.

Todo el código que vas a encontrar acá está desarrollado con **HTML5, CSS3, JavaScript y TypeScript** 🚀. A lo largo de mi cursada fui pasando por una gran serie de actividades para adquirir distintos conceptos. Este repositorio reúne, no solo la resolución de los trabajos prácticos, sino también los conceptos clave, apuntes, explicaciones y ejemplos prácticos de cada tema que fui aprendiendo.

## 📋 Índice

1. [Estructura del repositorio](#1-estructura-del-repositorio)
2. [Cómo ejecutar los proyectos](#2-cómo-ejecutar-los-proyectos)
3. [HTML5 — Fundamentos](#3-html5--fundamentos)
4. [HTML5 — Formularios, tablas y semántica](#4-html5--formularios-tablas-y-semántica)
5. [CSS — Selectores, colores y fondos](#5-css--selectores-colores-y-fondos)
6. [CSS — Modelo de caja, Flexbox y Grid](#6-css--modelo-de-caja-flexbox-y-grid)
7. [JavaScript — Fundamentos](#7-javascript--fundamentos)
8. [JavaScript — Funciones, DOM y LocalStorage](#8-javascript--funciones-dom-y-localstorage)
9. [JavaScript — Fetch y consumo de APIs](#9-javascript--fetch-y-consumo-de-apis)
10. [TypeScript + Vite](#10-typescript--vite)
11. [Autenticación, roles y protección de rutas](#11-autenticación-roles-y-protección-de-rutas)
12. [Trabajos prácticos](#12-trabajos-prácticos)

---

## 1. Estructura del repositorio

Cada carpeta `TP-N` agrupa los ejercicios de una misma unidad, y dentro de cada `ejercicio-N` está la resolución completa y ejecutable.

```text
frontend-ts-utn-prog3/
├── TP-1/                  → HTML: fundamentos, formularios, tablas y semántica
│   ├── ejercicio-1/       → Ficha de una película (HTML puro)
│   ├── ejercicio-2/       → Landing de planes + formulario de contacto
│   └── ejercicio-3/       → Integrador: Food Store (catálogo + admin)
├── TP-2/                  → CSS: selectores, modelo de caja, Flexbox y Grid
│   ├── ejercicio-1/       → Tarjeta de perfil
│   ├── ejercicio-2/       → Catálogo con Flexbox y Grid
│   └── ejercicio-3/       → Integrador: Login de Food Store
├── TP-3/                  → JavaScript: lenguaje, DOM y APIs
│   ├── ejercicio-1/       → Fundamentos del lenguaje
│   ├── ejercicio-2/       → Lista de tareas con LocalStorage
│   ├── ejercicio-3/       → Personajes de Los Simpsons (Fetch)
│   └── ejercicio-4/       → Integrador: Food Store dinámico
└── TP-4/                  → TypeScript + Vite
    ├── ejercicio-1/       → Contador tipando el DOM
    ├── ejercicio-2/       → Consumo de API tipado
    └── ejercicio-3/       → Integrador: autenticación y roles
```

---

## 2. Cómo ejecutar los proyectos

### Ejercicios de HTML, CSS y JavaScript (TP-1, TP-2 y TP-3)

No necesitan instalación. Alcanza con abrir el `index.html` de cada ejercicio en el navegador.

Si querés una experiencia más cómoda (recarga automática), podés usar la extensión **Live Server** de VS Code: clic derecho sobre el `index.html` → *Open with Live Server*.

> En los ejercicios de JavaScript, los resultados se ven en la **consola del navegador** (F12 → pestaña *Console*).

### Ejercicios de TypeScript + Vite (TP-4)

Cada ejercicio es un proyecto Vite independiente. Hay que entrar a su carpeta, instalar dependencias y levantar el servidor:

```bash
cd TP-4/ejercicio-1
npm install
npm run dev
```

Vite levanta un servidor local (por defecto `http://localhost:5173`) con **hot-reload**: cada vez que guardás un archivo, el navegador se actualiza solo.

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

---

## 3. HTML5 — Fundamentos

HTML describe la **estructura y el significado** del contenido, no su apariencia. Un título es un título porque es un `<h1>`, no porque esté en negrita.

### Documento HTML5

La estructura mínima válida de cualquier página:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi primera página</title>
</head>
<body>
    <h1>¡Hola, Mundo!</h1>
</body>
</html>
```

- `<!DOCTYPE html>` le indica al navegador que es un documento HTML5.
- `<head>` guarda los metadatos (título, codificación, viewport). No se ve en la página.
- `<body>` contiene todo lo que sí se ve.

### Encabezados, párrafos y saltos de línea

Los encabezados van de `<h1>` (el más importante) a `<h6>` (el menos importante). Se usan para organizar la jerarquía del contenido, no para agrandar texto.

```html
<h1>Spider-Man</h1>
<h2>Ficha técnica</h2>

<p>
    Director: Sam Raimi<br>
    Año: 2002<br>
    Duración: 121 minutos
</p>
```

El `<br>` corta la línea dentro de un mismo párrafo. No se usa para separar párrafos: para eso existe otro `<p>`.

### Listas

- `<ul>` → lista **desordenada** (el orden no importa): el reparto de una película.
- `<ol>` → lista **ordenada** (el orden sí importa): temporadas, pasos, un ranking.

```html
<ul>
    <li>Tobey Maguire</li>
    <li>Willem Dafoe</li>
</ul>

<ol>
    <li>Primer paso</li>
    <li>Segundo paso</li>
</ol>
```

La regla para elegir: **si cambiar el orden cambia el significado, va `<ol>`; si no, va `<ul>`**.

### Imágenes y enlaces

```html
<img src="poster.jpg" alt="Póster de Spider-Man (2002)">

<a href="https://es.wikipedia.org/wiki/Spider-Man_(película)" target="_blank">
    Más información
</a>
```

- `alt` describe la imagen: se muestra si no carga y lo leen los lectores de pantalla.
- `target="_blank"` abre el enlace en una pestaña nueva.

### Ruta de los archivos

Las rutas pueden ser **relativas** (`./assets/foto.jpg`, `../index.html`) o **absolutas** (`https://...`). Las relativas se resuelven desde la ubicación del archivo HTML que las usa.

---

## 4. HTML5 — Formularios, tablas y semántica

### Formularios

Un formulario agrupa los campos con los que el usuario ingresa datos. Cada campo debe tener su `<label>` asociado mediante `for` + `id`.

```html
<form action="#" method="get">
    <label for="nombre">Nombre:</label>
    <input type="text" id="nombre" name="nombre" required>

    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>

    <label for="plan">Plan:</label>
    <select id="plan" name="plan" required>
        <option value="">Seleccionar...</option>
        <option value="basico">Básico</option>
        <option value="premium">Premium</option>
    </select>

    <fieldset>
        <legend>Tipo de consulta</legend>
        <label for="consulta1">Contratación</label>
        <input type="radio" id="consulta1" name="consulta" value="contratacion">

        <label for="consulta2">Soporte técnico</label>
        <input type="radio" id="consulta2" name="consulta" value="soporte">
    </fieldset>

    <textarea id="mensaje" name="mensaje" rows="4"></textarea>

    <label for="terminos">Aceptar términos</label>
    <input type="checkbox" id="terminos" name="terminos">

    <button type="submit">Enviar</button>
</form>
```

- Los `<input type="radio">` de un mismo grupo comparten el atributo `name` para ser mutuamente excluyentes.
- `<fieldset>` + `<legend>` agrupan opciones relacionadas.
- `required` hace que el campo sea obligatorio antes de enviar.

### Tablas

Se usan para **datos comparables** en filas y columnas, no para maquetar.

```html
<table border="1">
    <thead>
        <tr>
            <th scope="col">Plan</th>
            <th scope="col">Precio</th>
            <th scope="col">Dispositivos</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row">Básico</th>
            <td>$9.99</td>
            <td>1</td>
        </tr>
    </tbody>
</table>
```

- `<th scope="col">` marca un encabezado de columna.
- `<th scope="row">` marca el encabezado de una fila.
- `<td>` son las celdas de datos.

### HTML semántico

Las etiquetas semánticas dicen **qué es cada parte** de la página:

| Etiqueta | Para qué sirve |
| --- | --- |
| `<header>` | Cabecera de la página o de una sección |
| `<nav>` | Bloque de navegación (enlaces) |
| `<main>` | Contenido principal, único por página |
| `<section>` | Bloque temático con su propio título |
| `<aside>` | Contenido lateral (categorías, publicidad) |
| `<article>` | Pieza independiente (un producto, una noticia) |
| `<footer>` | Pie de página |

---

## 5. CSS — Selectores, colores y fondos

CSS se encarga de la **presentación**. La regla de oro es mantenerlo separado del HTML, en un archivo externo vinculado desde el `<head>`:

```html
<link rel="stylesheet" href="style.css">
```

### Sintaxis de una regla

```css
selector {
    propiedad: valor;
}
```

### Tipos de selectores

```css
/* Selector de tipo: todos los elementos de esa etiqueta */
body {
    font-family: Arial, sans-serif;
}

/* Selector de id: un único elemento (se escribe con #) */
#site-header {
    background-color: #2c3e50;
    color: #ffffff;
}

/* Selector de clase: reutilizable en muchos elementos (se escribe con .) */
.card {
    background-color: #ffffff;
}

/* Selector descendiente: elementos dentro de otro */
.card p {
    color: #555555;
}
```

### Colores y fondos

- `color` → color del texto.
- `background-color` → color de fondo.

```css
.skills li {
    background-color: #2c9d5f;
    color: #ffffff;
}
```

Los colores se pueden escribir en hexadecimal (`#2c3e50`), con `rgb()` o con nombres (`red`).

### Variables CSS

Permiten definir una paleta una sola vez y reutilizarla en todo el proyecto:

```css
:root {
    --color-primario: #ff6347;
    --color-fondo: #f0f0f0;
    --color-texto: #333;
}

body {
    background-color: var(--color-fondo);
    color: var(--color-texto);
}
```

---

## 6. CSS — Modelo de caja, Flexbox y Grid

### Modelo de caja (Box Model)

Todo elemento es una caja compuesta por cuatro capas:

```text
┌─────────────────────────────┐
│           margin            │
│  ┌───────────────────────┐  │
│  │        border         │  │
│  │  ┌─────────────────┐  │  │
│  │  │     padding     │  │  │
│  │  │  ┌───────────┐  │  │  │
│  │  │  │ contenido │  │  │  │
│  │  │  └───────────┘  │  │  │
│  │  └─────────────────┘  │  │
│  └───────────────────────┘  │
└─────────────────────────────┘
```

```css
.login-form {
    padding: 35px;              /* espacio interno */
    margin: 20px;               /* espacio externo */
    border: 2px solid #ddd;     /* borde */
    border-radius: 10px;        /* esquinas redondeadas */
    box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
}
```

### Flexbox (una dimensión)

Flexbox acomoda los hijos en **una fila o una columna**. Las propiedades van en el **contenedor**, no en los hijos.

```css
.featured-card {
    display: flex;
    align-items: center;    /* alinea en el eje transversal */
    justify-content: center; /* alinea en el eje principal */
    gap: 20px;              /* separación entre hijos */
}

.featured-info {
    display: flex;
    flex-direction: column; /* apila los hijos en columna */
}
```

### Grid (dos dimensiones)

Grid acomoda los hijos en **filas y columnas** a la vez.

```css
.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr); /* 3 columnas iguales */
    gap: 20px;
}
```

### Pseudoclases

Permiten aplicar estilos según el estado del elemento:

```css
input:focus {
    border-color: #ff4500;
    outline: none;
}

button:hover {
    background-color: #ff4500;
    cursor: pointer;
}
```

---

## 7. JavaScript — Fundamentos

JavaScript le agrega **comportamiento** a la página. En esta unidad se trabaja con el lenguaje puro y los resultados se revisan con `console.log` en la consola del navegador (F12).

### Variables y tipos de dato

```javascript
let nombre = "Juan";              // string
let edad = 30;                    // number
let esEstudiante = true;          // boolean
let hobbies = ["leer", "correr"]; // array
let direccion = { calle: "Calle Falsa", numero: 123 }; // object

const PI = 3.14159; // const no se puede reasignar
```

`typeof` devuelve el tipo de un valor:

```javascript
console.log(typeof nombre);  // "string"
console.log(typeof hobbies); // "object" (¡los arrays también son objetos!)
```

### Operadores y comparaciones

```javascript
console.log(5 + 3);  // 8
console.log(5 % 3);  // 2 (resto de la división)

console.log(5 == "5");  // true  → compara solo el valor (conversión de tipo)
console.log(5 === "5"); // false → compara valor y tipo (estricta)
```

### Condicionales y bucles

```javascript
let numero = 7;

if (numero % 2 === 0) {
    console.log(numero + " es par.");
} else {
    console.log(numero + " es impar.");
}

for (let i = 0; i < frutas.length; i++) {
    console.log("Fruta " + i + ":", frutas[i]);
}

let contador = 1;
while (contador <= 5) {
    console.log(contador);
    contador++;
}
```

---

## 8. JavaScript — Funciones, DOM y LocalStorage

### Funciones

```javascript
const sumar = (a, b) => {
    return a + b;
};
```

### DOM y eventos

El **DOM** es la representación de la página que JavaScript puede leer y modificar.

```javascript
const boton = document.getElementById("btn-sumar");

boton.addEventListener("click", () => {
    console.log("¡Hiciste clic!");
});
```

Para crear e insertar elementos:

```javascript
const lista = document.getElementById("todo-list");

const li = document.createElement("li");
li.textContent = "Nueva tarea";
lista.appendChild(li);
```

### Estado → render → persistencia

En una aplicación interactiva, los datos viven en un array (el **estado**) y la pantalla se dibuja a partir de ese estado:

```javascript
let todos = JSON.parse(localStorage.getItem("todos")) || [];

const guardarTodos = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos(); // la vista se redibuja desde el estado
};

const renderTodos = () => {
    lista.innerHTML = "";
    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.textContent = todo.texto;
        lista.appendChild(li);
    });
};
```

Cada vez que el estado cambia, se guarda y se vuelve a renderizar. Así lo que se ve siempre coincide con lo que hay.

### LocalStorage y JSON

`localStorage` solo guarda **texto**, y persiste entre recargas:

```javascript
// Guardar: array → texto
localStorage.setItem("todos", JSON.stringify(todos));

// Leer: texto → array
const todos = JSON.parse(localStorage.getItem("todos")) || [];
```

### Evento submit y preventDefault

```javascript
form.addEventListener("submit", (evento) => {
    evento.preventDefault(); // evita que la página se recargue
    // ...
});
```

---

## 9. JavaScript — Fetch y consumo de APIs

Una **API** es un servicio externo que devuelve datos cuando le pedís una URL (endpoint). El flujo es: **pedir → esperar → convertir a JSON → mostrar**.

```javascript
const URL_API = "https://thesimpsonsapi.com/api/characters";

const obtenerPersonajes = async () => {
    try {
        const respuesta = await fetch(URL_API);

        if (!respuesta.ok) {
            throw new Error("Error al cargar los datos");
        }

        const datos = await respuesta.json();
        console.log("Personajes obtenidos:", datos.results);

        return datos.results;
    } catch (error) {
        console.error(error);
    }
};
```

- `async` marca una función que puede esperar.
- `await` pausa la ejecución hasta que la promesa se resuelve.
- `response.json()` también es asincrónico, por eso lleva `await`.
- La respuesta completa trae `count`, `next`, `prev`, `pages` y `results`. Los personajes están en `results`.

### Renderizar los datos

```javascript
personajes.forEach((personaje) => {
    const card = document.createElement("div");
    card.classList.add("personaje-card");
    card.innerHTML = `
        <img src="${URL_IMAGENES}${personaje.portrait_path}" alt="${personaje.name}">
        <h3>${personaje.name}</h3>
        <p>Ocupación: ${personaje.occupation}</p>
        <p>Status: ${personaje.status}</p>
        <p>Edad: ${personaje.age}</p>
    `;
    contenedor.appendChild(card);
});
```

Los **template strings** (comillas invertidas `` ` ``) permiten insertar variables dentro del HTML con `${...}`.

---

## 10. TypeScript + Vite

### ¿Qué es Vite?

Vite es una herramienta que genera la estructura del proyecto y levanta un servidor de desarrollo con recarga automática.

```bash
npm create vite@latest tp1_ts -- --template vanilla-ts
cd tp1_ts
npm install
npm run dev
```

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | El HTML de la página |
| `src/main.ts` | Punto de entrada de TypeScript |
| `src/style.css` | Los estilos |
| `package.json` | Scripts y dependencias |
| `tsconfig.json` | Configuración de TypeScript |

### Tipar el DOM

`querySelector` devuelve un `Element` genérico (o `null`). Con el genérico `<T>` le decimos qué tipo concreto es:

```typescript
const valor = document.querySelector<HTMLParagraphElement>("#valor");
const botonSumar = document.querySelector<HTMLButtonElement>("#btn-sumar");

let contador: number = 0;

const actualizarValor = (): void => {
    if (valor) {
        valor.textContent = contador.toString();
    }
};

botonSumar?.addEventListener("click", () => {
    contador++;
    actualizarValor();
});
```

Así el editor conoce las propiedades del elemento (`textContent`, `addEventListener`) y avisa de errores **antes** de ejecutar.

### Interfaces y módulos

Una **interfaz** describe la forma de un objeto:

```typescript
export interface Personaje {
    id: number;
    age: number;
    name: string;
    occupation: string;
    portrait_path: string;
    phrases: string[];
    status: string;
}

export interface RespuestaPersonajes {
    count: number;
    next: string | null;
    prev: string | null;
    pages: number;
    results: Personaje[];
}
```

La función de API devuelve una promesa tipada:

```typescript
export const obtenerPersonajes = async (): Promise<Personaje[]> => {
    const respuesta = await fetch(URL_API);
    const datos = await respuesta.json() as RespuestaPersonajes;
    return datos.results;
};
```

Cada archivo tiene **una responsabilidad**:

```text
src/
├── types/personaje.ts   → interfaces (formas de los datos)
├── api/personajes.ts    → fetch y datos tipados
├── main.ts              → vista y render
└── style.css            → estilos
```

Se usa `import type` para importar solo tipos (no código):

```typescript
import { obtenerPersonajes } from "./api/personajes";
import type { Personaje } from "./types/personaje";
```

---

## 11. Autenticación, roles y protección de rutas

El integrador de TypeScript agrega un flujo de seguridad que protege las páginas según el rol del usuario, usando `localStorage` como base de datos simulada.

### Tipos de usuario

```typescript
export type Rol = "client" | "admin";

export interface IUser {
    email: string;
    password: string;
    loggedIn: boolean;
    role: Rol;
}
```

### Registro y login

- Los usuarios registrados se guardan como **array** en `localStorage` bajo la clave `"users"`.
- La sesión activa se guarda como **objeto** bajo la clave `"userData"`.
- El login busca una coincidencia de `email` y `password` dentro de `"users"`.

```typescript
const users = getUsers();
const loggedUser = users.find(
    (user) => user.email === email && user.password === password
);

if (!loggedUser) {
    alert("El email o la contraseña son incorrectos.");
    return;
}

saveUser({ ...loggedUser, loggedIn: true });
```

### El "guard" de rutas

Cada página protegida llama a una función central que valida la sesión antes de mostrar el contenido:

```typescript
export const checkAuthUser = (
    loginRoute: string,
    allowedRoute: string,
    requiredRole: Rol
): void => {
    const userData = getUser();

    if (!userData) {
        navigate(loginRoute); // no hay sesión → al login
        return;
    }

    const sessionUser: IUser = JSON.parse(userData);

    if (!sessionUser.loggedIn) {
        navigate(loginRoute);
        return;
    }

    if (sessionUser.role !== requiredRole) {
        navigate(allowedRoute); // rol incorrecto → a su zona permitida
    }
};
```

De esta manera, un usuario `client` que intente entrar a `/admin/` por URL es redirigido automáticamente a su zona permitida.

> ⚠️ Importante: esto es una **simulación educativa**. En un sistema real, las contraseñas nunca se guardan en texto plano en el navegador: se validan en un backend con hash y sesiones seguras.

---

## 12. Trabajos prácticos

| TP | Ejercicio | Tema | Archivo principal |
| --- | --- | --- | --- |
| TP-1 | [ejercicio-1](TP-1/ejercicio-1/index.html) | HTML: fundamentos, listas, medios y enlaces | `index.html` |
| TP-1 | [ejercicio-2](TP-1/ejercicio-2/index.html) | HTML: formularios, tablas y semántica | `index.html` |
| TP-1 | [ejercicio-3](TP-1/ejercicio-3/index.html) | Integrador HTML: Food Store | `index.html` / `admin.html` |
| TP-2 | [ejercicio-1](TP-2/ejercicio-1/index.html) | CSS: selectores, colores y fondos | `index.html` / `style.css` |
| TP-2 | [ejercicio-2](TP-2/ejercicio-2/index.html) | CSS: Flexbox y Grid | `index.html` / `style.css` |
| TP-2 | [ejercicio-3](TP-2/ejercicio-3/login.html) | Integrador CSS: login | `login.html` / `login.css` |
| TP-3 | [ejercicio-1](TP-3/ejercicio-1/index.html) | JS: fundamentos del lenguaje | `script.js` |
| TP-3 | [ejercicio-2](TP-3/ejercicio-2/index.html) | JS: funciones, DOM y LocalStorage | `script.js` |
| TP-3 | [ejercicio-3](TP-3/ejercicio-3/index.html) | JS: Fetch y APIs | `script.js` |
| TP-3 | [ejercicio-4](TP-3/ejercicio-4/index.html) | Integrador JS: Food Store dinámico | `js/main.js` |
| TP-4 | [ejercicio-1](TP-4/ejercicio-1/index.html) | TS + Vite: tipar el DOM | `src/main.ts` |
| TP-4 | [ejercicio-2](TP-4/ejercicio-2/index.html) | TS + Vite: consumo de API tipado | `src/main.ts` |
| TP-4 | [ejercicio-3](TP-4/ejercicio-3/index.html) | Integrador TS: autenticación y roles | `src/main.ts` |

---

> *"Primero resuelve el problema. Después, escribe el código."* — **John Johnson**
