// ! 2. Ingreso de Datos por Teclado

const prompt = require("prompt-sync")();

// Ejercicio 1:
let añoNacimiento = prompt("Escriba su año de nacimiento: ");
añoNacimiento = Number(añoNacimiento);
let añoActual = 2025;
let edadCalculada = añoActual - añoNacimiento;
console.log("Su edad es ", edadCalculada);

// Ejercicio 2:
let numero1 = prompt("Ingresa el primer numero: ");
let numero2 = prompt("Ingresa el segundo numero: ");
numero1 = Number(numero1);
numero2 = Number(numero2);
let suma = numero1 + numero2;
console.log("La suma es: ", suma);