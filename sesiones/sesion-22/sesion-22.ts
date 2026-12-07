export {};
// Ejercicio 1. Coordenadas geográficas para logística en Oriente
type Coordenadas = [number, number]; // [latitud, longitud]

const parqueCentral: Coordenadas = [13.4833, -88.1833];

console.log("--- Ejercicio 1: Coordenadas ---");
console.log(`Parque Central de San Miguel -> latitud: ${parqueCentral[0]}, longitud: ${parqueCentral[1]}`);

// Experimentos con errores. Están dentro de una función que no se llama
// para que el programa siga corriendo. Quita la marca @ts-expect-error de
// una línea y verás el error que muestra el compilador.
function experimentosCoordenadas(): void {
  // Error: la tupla [number, number] tiene exactamente 2 posiciones, y aquí
  // se intenta guardar 3. El compilador dice que el origen tiene 3 elementos
  // y el destino solo permite 2.
  // @ts-expect-error
  const conTercerValor: Coordenadas = [13.4833, -88.1833, 100];

  // Error: la primera posición debe ser number, y aquí llega un texto.
  // El compilador dice que string no se puede asignar a number.
  // @ts-expect-error
  const ordenInvertido: Coordenadas = ["-88.1833", 13.4833];

  // Error: la posición 2 no existe en una tupla de dos elementos.
  // El compilador dice que la tupla de longitud 2 no tiene elemento en el índice 2.
  // @ts-expect-error
  console.log(parqueCentral[2]);

  console.log(conTercerValor, ordenInvertido);
}
// Aviso para el análisis: con la declaración de arriba, parqueCentral.push(5)
// sí compila, porque push es un método de arreglo y TypeScript lo permite
// en tuplas normales. Para bloquearlo hay que declarar la tupla con readonly
console.log("");

// Ejercicio 2. Registro inmutable de matrícula universitaria
type RegistroEstudiante = readonly [string, number]; // [nombre_completo, edad]
const estudiante: RegistroEstudiante = ["Carlos Alberto Rivera Méndez", 20];

console.log("--- Ejercicio 2: Registro de matrícula ---");
if (Number.isInteger(estudiante[1])) {
  console.log(`Estudiante: ${estudiante[0]}, edad: ${estudiante[1]} años.`);
} else {
  console.log("La edad debe ser un número entero.");
}
console.log("");

// Ejercicio 3. Cobro en punto de venta de pupusería
type LineaCompra = [string, number, number]; // [producto, precio_unitario, cantidad]

const orden: LineaCompra = ["Pupusas revueltas", 0.75, 6];

function calcularCobro(linea: LineaCompra): void {
  const producto: string = linea[0];
  const precioUnitario: number = linea[1];
  const cantidad: number = linea[2];
  const total: number = precioUnitario * cantidad;

  console.log(`Producto: ${producto}`);
  console.log(`Precio unitario: $${precioUnitario.toFixed(2)}`);
  console.log(`Cantidad: ${cantidad}`);
  console.log(`Total a pagar: $${total.toFixed(2)}`);
}

console.log("--- Ejercicio 3: Cobro en la pupusería ---");
calcularCobro(orden);
console.log("");

// Ejercicio 4. Auditoría de consistencia: arreglo vs. tupla
console.log("--- Ejercicio 4: Arreglo frente a tupla ---");

// Versión del desarrollador junior: arreglo con tipo unión.
// Cada posición puede ser string O number, sin importar el lugar.
let respuesta: (string | number)[] = [200, "OK"];

// Mutaciones que TypeScript deja pasar sin quejarse:
respuesta.push("dato arbitrario"); // tercer elemento no previsto
respuesta = ["OK", 200];           // orden alterado
respuesta.push(404, 500, "otro");  // más elementos sin control

console.log("Con arreglo, el contrato queda roto:", respuesta);

// Corrección: tupla estricta. El estado va primero (number) y el mensaje
// después (string). Con readonly tampoco se puede agregar ni cambiar nada.
type RespuestaServidor = readonly [number, string]; // [estado, mensaje]

const respuestaSegura: RespuestaServidor = [200, "OK"];
console.log("Con tupla, el contrato se mantiene:", respuestaSegura);

function intentosDeRomperElContrato(): void {
  // @ts-expect-error el orden está invertido: se esperaba number primero
  const ordenAlterado: RespuestaServidor = ["OK", 200];

  // @ts-expect-error la tupla tiene solo 2 posiciones
  const tresElementos: RespuestaServidor = [200, "OK", "extra"];

  // @ts-expect-error readonly no permite push
  respuestaSegura.push("dato arbitrario");

  // @ts-expect-error readonly no permite reasignar posiciones
  respuestaSegura[0] = 404;

  console.log(ordenAlterado, tresElementos);
}

// Por qué la primera versión es un problema: el tipo (string | number)[]
// solo dice "una lista de cosas que son texto o número", sin importar cuántas
// ni en qué orden. La tupla, en cambio, fija la longitud, el tipo de cada
// posición y el orden, y con readonly además impide modificarla después.
console.log("");

// ---------------------------------------------------------------
// Ejercicio 5. Mini-inventario con una colección de tuplas
// ---------------------------------------------------------------
type ItemInventario = [string, string, number, number]; // [sku, nombre, precio, stock]

const inventario: ItemInventario[] = [
  ["FER-001", "Martillo", 8.5, 12],
  ["FER-002", "Destornillador plano", 3.25, 30],
  ["FER-003", "Cinta métrica 5 m", 4.75, 18],
  ["FER-004", "Alicate universal", 6.9, 9],
  ["FER-005", "Caja de clavos 2 pulgadas", 2.1, 40],
];

console.log("--- Ejercicio 5: Inventario de la ferretería ---");
let valorTotal: number = 0;

for (const item of inventario) {
  const sku: string = item[0];
  const nombre: string = item[1];
  const precio: number = item[2];
  const stock: number = item[3];
  const valorLinea: number = precio * stock;

  valorTotal += valorLinea;
  console.log(`${sku} | ${nombre} | $${precio.toFixed(2)} x ${stock} = $${valorLinea.toFixed(2)}`);
}

console.log(`Valor total retenido en stock: $${valorTotal.toFixed(2)}`);
console.log("");

// ---------------------------------------------------------------
// Ejercicio 6. Decisión arquitectónica: tupla vs. interface
// ---------------------------------------------------------------
// Opción A: type PagoTupla = [string, number, boolean];
// Opción B: interface PagoMunicipal { numeroCuenta: string; monto: number; solvente: boolean; }
//
// Justificación:
//
// La tupla funciona bien cuando el dato es pequeño, de vida corta y se
// usa cerca de donde se crea. Con dos o tres valores y un orden evidente
// (como una coordenada [latitud, longitud]), escribirla es más rápido
// que declarar una interfaz, y se puede desestructurar en una línea. En
// rendimiento, la ventaja es mínima: ambos se ejecutan casi igual, y la
// diferencia real es de brevedad al escribir, no de velocidad. Sirve
// para devolver varios valores desde una función, para scripts rápidos o
// para datos que no van a cruzar módulos.
//
// El problema aparece cuando el registro vive más tiempo. En
// [string, number, boolean], quien lee pago[1] tiene que adivinar si
// es el monto, una cantidad de cuotas o un descuento, y pago[2] podría
// ser solvente, moroso o activo. Si mañana se agrega un campo en medio, hay
// que revisar cada lugar que use posiciones, y el compilador no avisa
// cuando dos campos del mismo tipo se intercambian. Eso es deuda técnica:
// código que funciona hoy pero cuesta entender y cambiar después. Un
// registro de pago municipal se lee en reportes, validaciones y reclamos
// de contribuyentes, así que conviene la interfaz, donde pago.monto
// se explica solo y agregar un campo opcional no rompe nada. Mi
// decisión sería la opción B para el pago municipal, y reservar las
// tuplas para pares o tríos obvios y de uso local.