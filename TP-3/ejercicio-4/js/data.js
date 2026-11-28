/* Consigna: ver el comienzo de main.js.
   Este archivo simula la base de datos local de Food Store. */

// Array de categorías (strings)
const categorias = ["Hamburguesas", "Pizzas", "Papas Fritas", "Bebidas"];

// Array de productos (objetos con id, nombre, descripción, precio, imagen y categoría)
const productos = [
    {
        id: 1,
        nombre: "Hamburguesa Triple",
        descripcion: "Triple carne, cheddar y bacon",
        precio: 25000,
        imagen: "./assets/paty.jpg",
        categoria: "Hamburguesas"
    },
    {
        id: 2,
        nombre: "Pizza de Pepperoni",
        descripcion: "Salsa de tomate, mozzarella y pepperoni",
        precio: 18000,
        imagen: "./assets/pizza.jpg",
        categoria: "Pizzas"
    },
    {
        id: 3,
        nombre: "Coca Cola",
        descripcion: "Refresco de cola con gas",
        precio: 2000,
        imagen: "./assets/coca.jpg",
        categoria: "Bebidas"
    },
    {
        id: 4,
        nombre: "Papas Fritas con bacon",
        descripcion: "Papas fritas crujientes con pedazos de bacon y queso",
        precio: 3000,
        imagen: "./assets/papas.jpg",
        categoria: "Papas Fritas"
    }
];
