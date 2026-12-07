
// Ejercicio 5
function mostrarInstrucciones(): void {
  console.log("=== AVISO ===");
  console.log("Antes de registrar datos, revise que la información esté completa.");
  console.log("Los números se escriben sin símbolos ni espacios.");
  console.log("");
}

mostrarInstrucciones();

// Ejercicio 1. Área de un espacio (función tradicional)
function calcularAreaRectangulo(largo: number, ancho: number): number {
  return largo * ancho;
}

console.log("--- Ejercicio 1: Área de espacios ---");
const areaSala: number = calcularAreaRectangulo(5, 4);
const areaBodega: number = calcularAreaRectangulo(8.5, 3.2);

console.log(`La sala mide 5 m x 4 m y tiene un área de ${areaSala} m².`);
console.log(`La bodega mide 8.5 m x 3.2 m y tiene un área de ${areaBodega.toFixed(2)} m².`);
console.log("");

// Ejercicio 2. Números pares 
const esNumeroPar = (numero: number): boolean => numero % 2 === 0;

console.log("--- Ejercicio 2: Equipos por número de lista ---");
const numerosDeLista: number[] = [1, 2, 7, 12, 15, 20];

for (const numero of numerosDeLista) {
  if (esNumeroPar(numero)) {
    console.log(`El número ${numero} es par: va al equipo de pares.`);
  } else {
    console.log(`El número ${numero} es impar: va al equipo de impares.`);
  }
}
console.log("");


// Ejercicio 3. Eliminación de código repetido
function mostrarBienvenida(nombre: string): void {
  console.log("=== Bienvenido al Congreso Universitario ===");
  console.log(`Participante: ${nombre}`);
  console.log("Gracias por asistir.");
  console.log("");
}

console.log("--- Ejercicio 3: Bienvenida a participantes ---");
mostrarBienvenida("Carlos");
mostrarBienvenida("Daniela");
mostrarBienvenida("Roberto");

// Ejercicio 4. Saludo personalizado
function crearSaludo(nombre: string): string {
  return `Hola, ${nombre}. Bienvenido a la Universidad de Oriente.`;
}

console.log("--- Ejercicio 4: Saludo personalizado ---");
const saludoUno: string = crearSaludo("Milton");
const saludoDos: string = crearSaludo("Andrea");
console.log(saludoUno);
console.log(saludoDos);
console.log("");


// Ejercicio 6. Refactorización del registro de ventas
function mostrarEncabezado(): void {
  console.log("=================================");
  console.log("      SISTEMA DE REGISTRO DE VENTAS");
  console.log("=================================");
}

function convertirPrecio(precioTexto: string): number {
  const precio: number = Number(precioTexto);
  if (isNaN(precio) || precio <= 0) {
    return NaN;
  }
  return precio;
}

function clasificarCliente(comprasPrevias: number): string {
  if (comprasPrevias >= 10) {
    return "Frecuente";
  } else if (comprasPrevias >= 3) {
    return "Regular";
  }
  return "Nuevo";
}

function calcularTotal(precio: number, cantidad: number, tipoCliente: string): number {
  const subtotal: number = precio * cantidad;
  let descuento: number = 0;

  if (tipoCliente === "Frecuente") {
    descuento = 0.1;
  } else if (tipoCliente === "Regular") {
    descuento = 0.05;
  }

  return subtotal - subtotal * descuento;
}

function mostrarResumen(
  precio: number,
  cantidad: number,
  tipoCliente: string,
  total: number
): void {
  console.log("--- Resumen de la venta ---");
  console.log(`Precio unitario: $${precio.toFixed(2)}`);
  console.log(`Cantidad: ${cantidad}`);
  console.log(`Tipo de cliente: ${tipoCliente}`);
  console.log(`Total a pagar: $${total.toFixed(2)}`);
}

// Programa principal
mostrarEncabezado();

const precioIngresado: string = "12.50"; // aquí iría lo que se lee del teclado
const cantidadVendida: number = 4;
const comprasPrevias: number = 5;

const precioValido: number = convertirPrecio(precioIngresado);

if (isNaN(precioValido)) {
  console.log("El precio ingresado no es válido. Venta cancelada.");
} else {
  const tipoCliente: string = clasificarCliente(comprasPrevias);
  const totalVenta: number = calcularTotal(precioValido, cantidadVendida, tipoCliente);
  mostrarResumen(precioValido, cantidadVendida, tipoCliente, totalVenta);
}