export {};

// Ejercicio 1. ¿Cambió realmente el precio?
function duplicarPrecio(precio: number): void {
  precio = precio * 2;
  console.log(`  Dentro de la función, el parámetro vale: ${precio}`);
}

console.log("--- Ejercicio 1: ¿Cambió el precio? ---");
const precioOriginal: number = 10;
console.log(`Antes de la llamada: ${precioOriginal}`);
duplicarPrecio(precioOriginal);
console.log(`Después de la llamada: ${precioOriginal}`);
console.log("");
// Ejercicio 2. Lista de estudiantes presentes
function agregarEstudiante(lista: string[], nuevo: string): void {
  lista.push(nuevo);
}

console.log("--- Ejercicio 2: Estudiantes presentes ---");
const presentes: string[] = ["Ana", "Carlos", "Mario"];
console.log(`Antes: ${presentes.length} elementos ->`, presentes);
agregarEstudiante(presentes, "Lucía");
console.log(`Después: ${presentes.length} elementos ->`, presentes);

// Comprobación: la hipótesis se cumplió, el arreglo quedó con cuatro.
//
// ¿Es igual o diferente al ejercicio anterior? Es diferente. Con el número,
// la función trabajó sobre una copia y el original no cambió. Con el
// arreglo, la función recibe la dirección del mismo arreglo, así que cuando
// hace push está modificando el arreglo original, el que también ve el
// resto del programa. Por eso presentes terminó con "Lucía" sin que
// la función tuviera que devolver nada.
console.log("");

// ---------------------------------------------------------------
// Ejercicio 5. Función segura vs. función con efecto secundario
// ---------------------------------------------------------------

// Alternativa A: modifica directamente el arreglo recibido (efecto secundario).
function aumentarPreciosEnSitio(precios: number[]): void {
  for (let i = 0; i < precios.length; i++) {
    precios[i] = precios[i] + 0.25;
  }
}

// Alternativa B: devuelve un arreglo nuevo y deja el original intacto.
// Para no tocar el original uso map(), que recorre el arreglo y construye
// otro con los resultados, sin modificar el de partida.
function obtenerPreciosConAumento(precios: number[]): number[] {
  return precios.map((precio: number): number => precio + 0.25);
}

console.log("--- Ejercicio 5: Aumento de $0.25 ---");

const listaA: number[] = [1.5, 2.75, 10, 0.99];
console.log("Alternativa A, antes:  ", listaA);
aumentarPreciosEnSitio(listaA);
console.log("Alternativa A, después:", listaA, "(el original cambió)");

const listaB: number[] = [1.5, 2.75, 10, 0.99];
const listaBNueva: number[] = obtenerPreciosConAumento(listaB);
console.log("Alternativa B, original:", listaB, "(sigue igual)");
console.log("Alternativa B, nueva:   ", listaBNueva);

// Respuestas:
//
// - ¿Cuál produce un efecto secundario?
//   La A. Cambia un dato que vive fuera de la función (el arreglo que le
//   pasaron), y quien la llamó puede enterarse de eso solo si mira el
//   arreglo después.
//
// - ¿Cuál conserva los datos originales?
//   La B. El arreglo original queda con los precios de antes y el
//   resultado viene en uno nuevo.
//
// - ¿En qué situación usaría cada una?
//   La A, cuando el arreglo es solo mío, es muy grande y quiero ahorrar
//   memoria, o cuando de verdad la idea es actualizar la lista oficial de
//   precios. La B, cuando el arreglo se usa en otras partes del programa,
//   cuando quiero comparar precios viejos y nuevos, o cuando necesito
//   poder deshacer el cambio. Como regla general, usaría la B por defecto
//   porque es más fácil de seguir y depurar.
//
// Mecanismo para no alterar el original (investigación):
// Hay varias formas de obtener una copia de un arreglo en TypeScript:
//   - [...arreglo]          (operador spread)
//   - arreglo.slice()
//   - Array.from(arreglo)
//   - arreglo.map(...)      (ya devuelve un arreglo nuevo)
// Elegí map() porque, en este caso, además de copiar, necesito transformar
// cada precio, así que hace las dos cosas en una sola instrucción. Si solo
// hubiera que copiar (por ejemplo, para ordenar sin tocar el original),
// usaría el spread por ser lo más corto y legible.
// Aviso: todas estas copias son superficiales. Sirven aquí porque los
// precios son números; si fueran objetos, la copia seguiría apuntando a
// los mismos objetos.