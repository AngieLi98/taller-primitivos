// ! Bucle while

const prompt = require("prompt-sync")();

// Ejercicio 1:
let numeroContador = prompt("Ingresa un numero mayor que 1: ");
let count = 1;

while (count <= numeroContador) {
    console.log("La cuenta va: ", count);
    count++;
}

// Ejercicio 2:
let contraseñaCorrecta = "1234";
let contador = 0;
let contraseñaIngresada = prompt("Ingrese su contraseña: ");

while (contraseñaIngresada !== contraseñaCorrecta) {
  contraseñaIngresada = prompt("Contraseña incorrecta. Intenta nuevamente: ");
  contador++;
}

console.log("Contraseña correcta");