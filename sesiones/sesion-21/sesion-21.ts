export {};
// Ejercicio 1: Declaración y acceso
// Reto: Calificaciones
console.log("=== Ejercicio 1 ===");
console.log("--- Reto: Calificaciones ---");

const calificaciones: number[] = [8.5, 9, 7.5, 10, 6.5];

console.log("Calificaciones:", calificaciones);
console.log(`Tercera calificación: ${calificaciones[2]}`);
console.log(`Cantidad almacenada: ${calificaciones.length}`);
console.log("");

// Reto: Equipo de trabajo
console.log("--- Reto: Equipo de trabajo ---");

const equipo: string[] = ["Ana", "Luis", "Marta", "Diego"];

console.log(`Primer integrante: ${equipo[0]}`);
console.log(`Último integrante: ${equipo[equipo.length - 1]}`);
console.log(`Cantidad de integrantes: ${equipo.length}`);

// Pregunta de análisis: ¿por qué la tercera posición usa el índice 2?
// Porque los arreglos empiezan a contar desde 0. El índice dice cuántos
// lugares hay que avanzar desde el inicio: el primer elemento está a cero
// lugares (índice 0), el segundo a uno (índice 1) y el tercero a dos
// (índice 2). Por eso "tercera posición" y "índice 2" son lo mismo, y el
// último elemento de un arreglo siempre está en length - 1.
console.log("");


// Ejercicio 2: Modificación y detección de errores
// Reto: Actualización de precios
console.log("=== Ejercicio 2 ===");
console.log("--- Reto: Actualización de precios ---");

const precios: number[] = [1.25, 3.5, 0.75, 2.0];

console.log("Precios originales:", precios);

// El segundo precio está en el índice 1. Se corrige de 3.5 a 3.75.
precios[1] = 3.75;

console.log("Precios actualizados:", precios);
console.log("");

// Reto: Acceso fuera de rango
console.log("--- Reto: Acceso fuera de rango ---");

const departamentos: string[] = ["San Miguel", "La Unión", "Morazán"];

// ¿Qué pasa al consultar departamentos[3]?
// El arreglo tiene 3 elementos, así que sus índices válidos son 0, 1 y 2.
// El índice 3 no existe, y JavaScript no lanza un error: devuelve undefined.
// TypeScript tampoco marca error en un arreglo normal (string[]), así que
// este fallo puede pasar desapercibido y mostrar "undefined" más adelante.
console.log(`departamentos[3] devuelve: ${departamentos[3]}`);

// Acceso corregido: el último elemento se obtiene con length - 1
console.log(`Último departamento: ${departamentos[departamentos.length - 1]}`);

// Justificación:
// El arreglo contiene 3 elementos y sus índices válidos van del 0 al 2
// (de 0 a length - 1). Por eso departamentos[3] se sale de rango.
console.log(`Cantidad de elementos: ${departamentos.length}`);
console.log("");


// Ejercicio 3: Tipos y sintaxis

// Reto: Asistencia semanal
console.log("=== Ejercicio 3 ===");
console.log("--- Reto: Asistencia semanal ---");

// Orden: lunes, martes, miércoles, jueves, viernes
const asistencia: boolean[] = [true, true, false, true, true];

console.log("Registro completo:", asistencia);
console.log(`Lunes: ${asistencia[0]}`);
console.log(`Miércoles: ${asistencia[2]}`);
console.log(`Viernes: ${asistencia[4]}`);
console.log(`Cantidad de días: ${asistencia.length}`);
console.log("");

// Reto: Dos formas de declarar
console.log("--- Reto: Dos formas de declarar ---");

const municipiosCorchetes: string[] = ["Chinameca", "Moncagua", "Chapeltique"];
const municipiosArray: Array<string> = ["Chinameca", "Moncagua", "Chapeltique"];

console.log(`Segundo municipio (string[]): ${municipiosCorchetes[1]}`);
console.log(`Segundo municipio (Array<string>): ${municipiosArray[1]}`);

// ¿Cuál sintaxis me resulta más legible?
// string[] me parece más fácil de leer: se entiende de un vistazo como
// "una lista de strings" y es más corta. Array<string> hace exactamente lo
// mismo, y el resultado es idéntico, pero se parece a la sintaxis de los
// genéricos (como Array<T>), y por eso sirve para ir familiarizándose con
// ellos. Para arreglos simples me quedo con string[].