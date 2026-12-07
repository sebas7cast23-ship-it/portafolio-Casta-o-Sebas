// Ejercicio 1. Saludo para estudiantes (apellido opcional)
function saludarEstudiante(nombre: string, apellido?: string): string {
  if (apellido) {
    return `Bienvenido a la plataforma académica, ${nombre} ${apellido}.`;
  }
  return `Bienvenido a la plataforma académica, ${nombre}.`;
}

console.log("--- Ejercicio 1: Saludo para estudiantes ---");
console.log(saludarEstudiante("Laura", "Martínez"));
console.log(saludarEstudiante("Kevin"));
console.log("");

// Ejercicio 2. Descuento predeterminado (parámetro por defecto)
function aplicarDescuento(precio: number, porcentaje: number = 10): number {
  const descuento: number = precio * (porcentaje / 100);
  return precio - descuento;
}

console.log("--- Ejercicio 2: Descuento en la librería ---");
const precioCompra: number = 50;

const conDescuentoNormal: number = aplicarDescuento(precioCompra);
console.log(`Compra de $${precioCompra.toFixed(2)} con el 10% habitual: pagan $${conDescuentoNormal.toFixed(2)}.`);

const conPromocion: number = aplicarDescuento(precioCompra, 25);
console.log(`Compra de $${precioCompra.toFixed(2)} con promoción del 25%: pagan $${conPromocion.toFixed(2)}.`);
console.log("");


// Ejercicio 3. Registro de estudiante (carrera por defecto)
function registrarEstudiante(
  nombre: string,
  carrera: string = "Ingeniería en Desarrollo de Software"
): string {
  return `Estudiante registrado: ${nombre}. Carrera: ${carrera}.`;
}

console.log("--- Ejercicio 3: Registro de nuevo ingreso ---");
console.log(registrarEstudiante("Carlos Ramírez"));
console.log(registrarEstudiante("Sofía Hernández", "Licenciatura en Psicología"));
console.log("");

// Ejercicio 4. Precio final con impuesto opcional
function calcularPrecioFinal(precioBase: number, impuesto?: number): number {
  if (impuesto !== undefined) {
    return precioBase + precioBase * (impuesto / 100);
  }
  return precioBase;
}

console.log("--- Ejercicio 4: Precio final ---");
const sinImpuesto: number = calcularPrecioFinal(20);
const conImpuesto: number = calcularPrecioFinal(20, 13);

console.log(`Producto de $20.00 sin impuesto: $${sinImpuesto.toFixed(2)}`);
console.log(`Producto de $20.00 con 13% de impuesto: $${conImpuesto.toFixed(2)}`);
console.log("");

// Ejercicio 5. Configuración de una búsqueda
function buscarCursos(texto: string, maxResultados: number = 5): void {
  console.log(`Buscando "${texto}": se mostrarán hasta ${maxResultados} resultados.`);
}

console.log("--- Ejercicio 5: Búsqueda de cursos ---");
buscarCursos("TypeScript");
buscarCursos("Bases de datos", 10);