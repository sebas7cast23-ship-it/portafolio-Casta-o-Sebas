// Ejercicio 1. Total de calificaciones acumuladas
function sumarCalificaciones(...calificaciones: number[]): number {
  let total: number = 0;
  for (const nota of calificaciones) {
    total += nota;
  }
  return total;
}

console.log("--- Ejercicio 1: Suma de calificaciones ---");
console.log(`Una nota (8.5): ${sumarCalificaciones(8.5)}`);
console.log(`Tres notas (7, 9, 8.5): ${sumarCalificaciones(7, 9, 8.5)}`);
console.log(`Cinco notas (6, 7.5, 8, 9, 10): ${sumarCalificaciones(6, 7.5, 8, 9, 10)}`);
console.log("");

// Ejercicio 2. Promedio de notas
function calcularPromedio(...notas: number[]): number {
  if (notas.length === 0) {
    return 0;
  }

  let suma: number = 0;
  for (const nota of notas) {
    suma += nota;
  }
  return suma / notas.length;
}

console.log("--- Ejercicio 2: Promedio de notas ---");
console.log(`Promedio de 7, 8 y 9: ${calcularPromedio(7, 8, 9).toFixed(2)}`);
console.log(`Promedio de 10 y 6.5: ${calcularPromedio(10, 6.5).toFixed(2)}`);
console.log(`Promedio sin notas: ${calcularPromedio().toFixed(2)}`);
console.log("");

// Ejercicio 3. Registro de números telefónicos
function registrarTelefonos(nombre: string, ...telefonos: string[]): void {
  console.log(`Estudiante: ${nombre}`);
  for (let i = 0; i < telefonos.length; i++) {
    console.log(`  Teléfono ${i + 1}: ${telefonos[i]}`);
  }
}

console.log("--- Ejercicio 3: Teléfonos de contacto ---");
registrarTelefonos("Ana Pérez", "7890-1234");
registrarTelefonos("Luis Gómez", "7123-4567", "2661-8899");
registrarTelefonos("Marta Díaz", "7456-7890", "2660-1122", "6987-6543");
console.log("");

// Ejercicio 4. Mayor valor registrado
function encontrarMayorVenta(...ventas: number[]): number | null {
  if (ventas.length === 0) {
    return null;
  }

  let mayor: number = ventas[0];
  for (const venta of ventas) {
    if (venta > mayor) {
      mayor = venta;
    }
  }
  return mayor;
}

function mostrarMayorVenta(...ventas: number[]): void {
  const mayor: number | null = encontrarMayorVenta(...ventas);
  if (mayor === null) {
    console.log("No se registraron ventas, no hay un valor mayor que mostrar.");
  } else {
    console.log(`La venta de mayor valor fue de $${mayor.toFixed(2)}.`);
  }
}

console.log("--- Ejercicio 4: Venta de mayor valor ---");
mostrarMayorVenta(25.5, 80, 12.75, 64.2);
mostrarMayorVenta(40);
mostrarMayorVenta();
console.log("");

// Ejercicio 5. Construcción de un mensaje
function construirMensaje(...fragmentos: string[]): string {
  return fragmentos.join(" ");
}

console.log("--- Ejercicio 5: Mensaje de la oficina ---");
console.log(construirMensaje("Su", "solicitud", "fue", "aprobada."));
console.log(construirMensaje("Favor", "presentarse", "a", "Registro", "Académico", "con", "su", "carnet."));
console.log("");

// Ejercicio 6. Arreglo directo frente a parámetros rest
function sumarConArreglo(numeros: number[]): number {
  let total: number = 0;
  for (const n of numeros) {
    total += n;
  }
  return total;
}

function sumarConRest(...numeros: number[]): number {
  let total: number = 0;
  for (const n of numeros) {
    total += n;
  }
  return total;
}

console.log("--- Ejercicio 6: Arreglo frente a rest ---");
console.log(`sumarConArreglo([4, 8, 15]) = ${sumarConArreglo([4, 8, 15])}`);
console.log(`sumarConRest(4, 8, 15) = ${sumarConRest(4, 8, 15)}`);

const misNumeros: number[] = [4, 8, 15];
console.log(`sumarConRest(...misNumeros) = ${sumarConRest(...misNumeros)}`);