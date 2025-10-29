// ! 3. Condicional if

const prompt = require("prompt-sync")();

// Ejercicio 1:
let edadIngresada = prompt("Ingresa tu edad: ");
if (edadIngresada >= 18) {
    console.log("Puedes entrar");
} else {
    console.log("No puedes entrar");
}

// Ejercicio 2:
let numeroClasificacion = prompt("Ingresa un número entero: ");
if (numeroClasificacion > 0){
    console.log("Es positivo");
} else if (numeroClasificacion < 0) {
    console.log("Es negativo");
} else {
    console.log("Es cero");
}