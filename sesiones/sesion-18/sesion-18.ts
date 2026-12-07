
export {};
// Ejercicio 1. Factorial para organizar paquetes
function factorial(n: number): number {
  if (!Number.isInteger(n)) {
    throw new Error("El factorial solo se calcula para números enteros.");
  }
  if (n < 0) {
    throw new Error("No existe el factorial de un número negativo.");
  }

  // Caso base: 0! y 1! valen 1
  if (n <= 1) {
    return 1;
  }

  // Llamada recursiva con n reducido en 1
  return n * factorial(n - 1);
}

console.log("--- Ejercicio 1: Factorial de paquetes ---");
console.log(`4 paquetes se pueden organizar de ${factorial(4)} maneras.`);
console.log(`5 paquetes se pueden organizar de ${factorial(5)} maneras.`);
console.log(`0 paquetes: ${factorial(0)} manera (el caso base).`);

try {
  factorial(-3);
} catch (error) {
  console.log(`Entrada inválida (-3): ${(error as Error).message}`);
}
console.log("");

// Ejercicio 2. Ahorro acumulado durante varios días
function ahorroAcumulado(dias: number): number {
  if (!Number.isInteger(dias)) {
    throw new Error("La cantidad de días debe ser un número entero.");
  }
  if (dias < 0) {
    throw new Error("La cantidad de días no puede ser negativa.");
  }

  // Caso base: sin días no hay ahorro
  if (dias === 0) {
    return 0;
  }

  // Lo de hoy más lo acumulado en los días anteriores
  return dias + ahorroAcumulado(dias - 1);
}

console.log("--- Ejercicio 2: Reto de ahorro ---");
console.log(`Después de 5 días ha ahorrado $${ahorroAcumulado(5)}.`);
console.log(`Después de 10 días ha ahorrado $${ahorroAcumulado(10)}.`);
console.log(`Después de 0 días ha ahorrado $${ahorroAcumulado(0)}.`);

try {
  ahorroAcumulado(-2);
} catch (error) {
  console.log(`Entrada inválida (-2): ${(error as Error).message}`);
}
console.log("");

// Ejercicio 3. Crecimiento de una secuencia (Fibonacci)
function fibonacci(posicion: number): number {
  if (!Number.isInteger(posicion)) {
    throw new Error("La posición debe ser un número entero.");
  }
  if (posicion < 0) {
    throw new Error("La posición no puede ser negativa.");
  }

  // Casos base: las dos primeras posiciones
  if (posicion === 0) {
    return 0;
  }
  if (posicion === 1) {
    return 1;
  }

  return fibonacci(posicion - 1) + fibonacci(posicion - 2);
}

function mostrarFibonacci(cantidad: number): void {
  const terminos: number[] = [];
  for (let i = 0; i < cantidad; i++) {
    terminos.push(fibonacci(i));
  }
  console.log(`Primeros ${cantidad} términos: ${terminos.join(", ")}`);
}

console.log("--- Ejercicio 3: Fibonacci ---");
console.log(`Término en la posición 4: ${fibonacci(4)}`);

const cantidadDeTerminos: number = 10; // cantidad establecida en el código
mostrarFibonacci(cantidadDeTerminos);

try {
  fibonacci(-1);
} catch (error) {
  console.log(`Entrada inválida (-1): ${(error as Error).message}`);
}
console.log("");

// Ejercicio 4. Contador recursivo de caracteres
function contarCaracteres(texto: string): number {
  // Caso base: una cadena vacía tiene 0 caracteres
  if (texto === "") {
    return 0;
  }

  // Cuenta 1 por el primer carácter y manda el resto a la siguiente llamada
  return 1 + contarCaracteres(texto.slice(1));
}

console.log("--- Ejercicio 4: Contador de caracteres ---");
const codigo: string = "UNIVO2026";
console.log(`El código "${codigo}" tiene ${contarCaracteres(codigo)} caracteres.`);
console.log(`La cadena vacía tiene ${contarCaracteres("")} caracteres.`);

// Explicación:
// En cada llamada, la función toma el primer carácter (que cuenta como 1) y
// le manda a la siguiente llamada todo lo que queda después de él, que es
// texto.slice(1). Con "UNIVO2026" las llamadas reciben, en orden:
//   "UNIVO2026" -> "NIVO2026" -> "IVO2026" -> "VO2026" -> "O2026"
//   -> "2026" -> "026" -> "26" -> "6" -> ""
// El proceso termina porque la cadena pierde un carácter en cada vuelta, y
// tarde o temprano llega a ser "". Ahí se cumple el caso base y devuelve 0,
// sin hacer más llamadas. Después, cada llamada pendiente suma su 1 al
// regresar: 9 caracteres en total.