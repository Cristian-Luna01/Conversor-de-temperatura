let celsius;

// Pide el dato y si no es un número, se repite en automático
do {
  celsius = Number(prompt("Ingresa la temperatura en Celsius:"));
} while (isNaN(celsius));

// Fórmulas
let fahrenheit = (celsius * 9 / 5) + 32;
let kelvin = celsius + 273.15;

// Consola
console.log("Grados Kelvin: " + kelvin);
console.log("Grados Fahrenheit: " + fahrenheit);

// En pantalla
document.write("Grados Kelvin: " + kelvin + "<br>");
document.write("Grados Fahrenheit: " + fahrenheit);