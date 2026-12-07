// Ejercicio 1. Extracción del elemento inicial
function primerElemento<T>(coleccion: T[]): T | undefined {
  return coleccion[0];
}

console.log("--- Ejercicio 1: Primer elemento de la cola ---");
const colaNombres: string[] = ["Rosa Martínez", "José Alvarado", "Elena Ríos"];
const colaTickets: number[] = [101, 102, 103, 104];

const primerNombre: string | undefined = primerElemento(colaNombres);
const primerTicket: number | undefined = primerElemento(colaTickets);

console.log(`Primer usuario en espera: ${primerNombre}`);
console.log(`Primer ticket asignado: ${primerTicket}`);

// Como T se infiere como string, aquí sí se pueden usar métodos de string:
if (primerNombre !== undefined) {
  console.log(`En mayúsculas: ${primerNombre.toUpperCase()}`);
}
// Y como el ticket es number, aquí se puede usar toFixed:
if (primerTicket !== undefined) {
  console.log(`Ticket con formato: ${primerTicket.toFixed(1)}`);
}
console.log("");

// Ejercicio 2. Inversión de colecciones operativas
function invertirColeccion<T>(coleccion: T[]): T[] {
  return [...coleccion].reverse();
}

console.log("--- Ejercicio 2: Orden inverso para auditoría ---");
const codigosDespacho: string[] = ["DSP-A01", "DSP-B17", "DSP-C09", "DSP-D22"];
const montosFactura: number[] = [15.5, 42.0, 8.75, 120.25];

const codigosInvertidos: string[] = invertirColeccion(codigosDespacho);
const montosInvertidos: number[] = invertirColeccion(montosFactura);

console.log("Códigos originales:", codigosDespacho);
console.log("Códigos invertidos:", codigosInvertidos);
console.log("Montos originales:", montosFactura);
console.log("Montos invertidos:", montosInvertidos);
console.log("");

// Ejercicio 3. Envoltura de valor e identidad
function identidad<T>(valor: T): T {
  return valor;
}

console.log("--- Ejercicio 3: Función identidad ---");

// Pruebas explícitas: se escribe el tipo entre < >
const duiExplicito: string = identidad<string>("01234567-8");
const edadExplicita: number = identidad<number>(21);
const solventeExplicito: boolean = identidad<boolean>(true);

// Pruebas inferidas: TypeScript deduce T a partir del argumento
const carnetInferido = identidad("US20250123");
const notaInferida = identidad(8.7);
const morosoInferido = identidad(false);

console.log(`DUI (explícito): ${duiExplicito}`);
console.log(`Edad (explícito): ${edadExplicita}`);
console.log(`Solvente (explícito): ${solventeExplicito}`);
console.log(`Carnet (inferido): ${carnetInferido}`);
console.log(`Nota (inferida): ${notaInferida}`);
console.log(`Moroso (inferido): ${morosoInferido}`);
console.log("");

// Ejercicio 4. any frente a un genérico
function conservaDatoAny(dato: any): any {
  return dato;
}

function conservaDatoGenerico<T>(dato: T): T {
  return dato;
}

console.log("--- Ejercicio 4: any frente a genérico ---");

// Llamadas con string, number y boolean
const textoAny = conservaDatoAny("hola");
const numeroAny = conservaDatoAny(42);
const booleanoAny = conservaDatoAny(true);

const textoGen = conservaDatoGenerico("hola");
const numeroGen = conservaDatoGenerico(42);
const booleanoGen = conservaDatoGenerico(true);

console.log(textoAny, numeroAny, booleanoAny);
console.log(textoGen, numeroGen, booleanoGen);

// Operaciones que no corresponden al tipo recibido:

// Con any, TypeScript no se queja. Esta línea compila, pero en ejecución
// fallaría porque un número no tiene el método toUpperCase().
// (Se deja dentro de un try para que el programa siga corriendo.)
try {
  console.log(numeroAny.toUpperCase());
} catch (error) {
  console.log("Con any, el error apareció recién al ejecutar:", (error as Error).message);
}


function erroresQueElGenericoAtrapa(): void {
  // @ts-expect-error numeroGen es number, y number no tiene toUpperCase()
  numeroGen.toUpperCase();
  textoGen.toFixed(2);
}

// Respuestas:
//
// 1. ¿En cuál versión TypeScript conserva información sobre el tipo?
//    En la genérica. Si entra un string, T pasa a ser string y la función
//    devuelve string. En la versión any, el tipo se pierde al entrar y
//    siempre sale any.
//
// 2. ¿En cuál versión podría pasar inadvertido un error?
//    En la de any. El compilador deja usar cualquier método sobre el
//    resultado, aunque no exista, y el fallo sale hasta que el programa
//    corre (como el toUpperCase() sobre un número de arriba).
//
// 3. ¿Qué ventajas ofrece el genérico?
//    Mantiene el tipo de lo que entra y de lo que sale, detecta los errores
//    al compilar, permite autocompletado correcto en el editor y se puede
//    reutilizar con cualquier tipo sin duplicar la función.
//
// 4. ¿Las dos funciones devuelven el mismo valor durante la ejecución?
//    Sí. Las dos devuelven exactamente el dato que reciben. Además, los
//    tipos de TypeScript desaparecen al compilar a JavaScript, así que en
//    ejecución las dos funciones son idénticas.
//
// 5. Si ambas devuelven el mismo valor, ¿por qué una alternativa es más segura?
//    Porque la diferencia está en lo que el compilador sabe sobre ese valor.
//    Con el genérico sabe qué tipo es y revisa cada uso que se le da; con
//    any deja de revisar y toda la responsabilidad pasa al programador.
console.log("");

// Ejercicio 5. Conteo y reporte de colecciones heterogéneas
interface ReporteLote {
  total: number;
  mensaje: string;
}

function reportarLote<T>(lote: T[]): ReporteLote {
  return {
    total: lote.length,
    mensaje: `Operación confirmada: se procesaron ${lote.length} elementos.`,
  };
}

console.log("--- Ejercicio 5: Reporte de lotes de inventario ---");
const codigosBarras: string[] = ["7501055300075", "7501055300082", "7501055300099"];
const descripciones: string[] = ["Agua 600 ml", "Galletas de vainilla"];
const existencias: boolean[] = [true, false, true, true];

console.log(reportarLote(codigosBarras).mensaje);
console.log(reportarLote(descripciones).mensaje);
console.log(reportarLote(existencias).mensaje);

function loteInvalido(): void {
  reportarLote(500);
}