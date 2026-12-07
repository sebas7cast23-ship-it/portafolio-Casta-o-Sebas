export {};

// 1. Representa las solicitudes
interface SolicitudPrestamo {
  id: number;
  estudiante: string;
  libro: string;
  categoria: string;
}

const solicitudes: SolicitudPrestamo[] = [
  { id: 1, estudiante: "Karla Mejía", libro: "Clean Code", categoria: "Tecnología" },
  { id: 2, estudiante: "Daniel Ortiz", libro: "Cien años de soledad", categoria: "Literatura" },
  { id: 3, estudiante: "Sofía Lazo", libro: "Redes de computadoras", categoria: "Tecnología" },
];

console.log("=== 1. Solicitudes iniciales ===");
console.log(solicitudes);
console.log("");

// 2. Registra y atiende solicitudes
// Nueva solicitud al final
solicitudes.push({ id: 4, estudiante: "Erick Pineda", libro: "El principito", categoria: "Literatura" });

// Solicitud prioritaria al inicio
solicitudes.unshift({ id: 5, estudiante: "Gabriela Díaz", libro: "Biología celular", categoria: "Ciencias" });

console.log("=== 2. Registro y atención ===");
console.log("Orden de la lista antes de atender:");
solicitudes.forEach((s: SolicitudPrestamo, posicion: number) => {
  console.log(`  ${posicion + 1}. [#${s.id}] ${s.estudiante} - ${s.libro}`);
});

// shift retira la primera y devuelve el elemento (o undefined si está vacía)
const atendida: SolicitudPrestamo | undefined = solicitudes.shift();

if (atendida !== undefined) {
  console.log(`Atendido: ${atendida.estudiante}, libro "${atendida.libro}".`);
} else {
  console.log("No hay solicitudes pendientes por atender.");
}
console.log("");

// 3. Consulta las solicitudes pendientes
console.log("=== 3. Consultas ===");

function buscarPendiente(id: number): void {
  const encontrada: SolicitudPrestamo | undefined = solicitudes.find(
    (s: SolicitudPrestamo) => s.id === id
  );

  if (encontrada !== undefined) {
    console.log(
      `Solicitud #${encontrada.id}: ${encontrada.estudiante}, "${encontrada.libro}" (${encontrada.categoria}).`
    );
  } else {
    console.log(`No hay una solicitud pendiente con el identificador ${id}.`);
  }
}

buscarPendiente(3);
buscarPendiente(5); // la #5 ya fue atendida, así que no está pendiente

// Cantidad antes del filtro, para compararla en el punto 4
const cantidadAntesDelFiltro: number = solicitudes.length;

const pendientesTecnologia: SolicitudPrestamo[] = solicitudes.filter(
  (s: SolicitudPrestamo) => s.categoria === "Tecnología"
);

console.log("Pendientes de Tecnología:");
console.log(pendientesTecnologia);
console.log("");

// 4. Comprueba los resultados
console.log("=== 4. Comprobación ===");
console.log("Arreglo final:");
console.log(solicitudes);
console.log(`Solicitudes pendientes: ${solicitudes.length}`);

console.log(`Arreglo original antes del filtro: ${cantidadAntesDelFiltro} solicitudes`);
console.log(`Arreglo original después del filtro: ${solicitudes.length} solicitudes`);
console.log(`Arreglo filtrado (Tecnología): ${pendientesTecnologia.length} solicitudes`);