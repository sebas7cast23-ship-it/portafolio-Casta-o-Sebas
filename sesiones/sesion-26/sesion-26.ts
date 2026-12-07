export {};

// 1. Inventario de una tienda (for...of)
interface Producto {
  nombre: string;
  precio: number;
}

const inventario: Producto[] = [
  { nombre: "Cuaderno universitario", precio: 2.5 },
  { nombre: "Lapicero azul", precio: 0.4 },
  { nombre: "Calculadora científica", precio: 18 },
];

function mostrarProductos(lista: Producto[]): void {
  for (const producto of lista) {
    console.log(`  - ${producto.nombre}`);
  }
}

console.log("=== 1. Inventario de la tienda ===");
mostrarProductos(inventario);

inventario.push({ nombre: "Mochila escolar", precio: 22.5 });
console.log("Después de agregar un producto:");
mostrarProductos(inventario);
console.log("");

// 2. Listado de estudiantes (for tradicional)
const estudiantes: string[] = ["Karla Mejía", "Daniel Ortiz", "Sofía Lazo", "Erick Pineda"];

console.log("=== 2. Lista de estudiantes ===");
for (let i = 0; i < estudiantes.length; i++) {
  console.log(`${i + 1}. ${estudiantes[i]}`);
}
console.log("");

// 3. Reporte de calificaciones (forEach)
const notas: number[] = [8.5, 6.0, 9.25, 5.5, 7.75, 10];

console.log("=== 3. Reporte de calificaciones ===");
notas.forEach((nota: number, indice: number) => {
  console.log(`Calificación ${indice + 1}: ${nota.toFixed(2)}`);
});
console.log("");

// 4. Conteo por condición (for...of + if)
const notaMinima: number = 6.0;
let aprobados: number = 0;

for (const nota of notas) {
  if (nota >= notaMinima) {
    aprobados++;
  }
}

console.log("=== 4. Conteo de aprobados ===");
console.log(`Nota mínima de aprobación: ${notaMinima.toFixed(1)}`);
console.log(`Estudiantes que alcanzaron la nota mínima: ${aprobados} de ${notas.length}`);
console.log("");

// 5. Total de ventas de la cafetería
const ventas: number[] = [1.25, 3.5, 0.75, 2.0, 4.25, 1.5, 2.75];

let totalRecaudado: number = 0;
for (const importe of ventas) {
  totalRecaudado += importe;
}

console.log("=== 5. Total de ventas ===");
console.log(`Ventas registradas: ${ventas.length}`);
console.log(`Total recaudado: $${totalRecaudado.toFixed(2)}`);
console.log("");

// 6. Comparación de recorridos
const titulos: string[] = ["Clean Code", "El principito", "Redes de computadoras"];

console.log("=== 6. Comparación de recorridos ===");

console.log("Versión con for:");
for (let i = 0; i < titulos.length; i++) {
  console.log(`  ${titulos[i]}`);
}

console.log("Versión con for...of:");
for (const titulo of titulos) {
  console.log(`  ${titulo}`);
}

console.log("Versión con forEach():");
titulos.forEach((titulo: string) => {
  console.log(`  ${titulo}`);
});