// ! Bucle for

const prompt = require("prompt-sync")();

// Ejercicio 1:
for (let i = 1; i <= 10; i++){
    console.log(i);
    
}

// Ejercicio 2:
let numeroTabla = prompt("Ingrese un número: ");
for (let i = 1; i <= 10; i++){
    let multiplicacion = i * numeroTabla;
    console.log(numeroTabla, "*", i, "=", multiplicacion);
}