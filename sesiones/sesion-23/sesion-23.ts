export {};

// Ejercicio 1: Gestión de inventario y pedidos
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
}

interface ItemCarrito {
  productoId: number;
  cantidad: number;
}

interface DetallePedido {
  nombre: string;
  cantidad: number;
  subtotal: number;
}

function buscarProductoPorId(catalogo: Producto[], id: number): Producto | undefined {
  return catalogo.find((p: Producto) => p.id === id);
}

function ejercicio1(): void {
  console.log("=== EJERCICIO 1: Inventario y pedidos ===");

  const catalogo: Producto[] = [
    { id: 1, nombre: "Cuaderno universitario", precio: 2.5, stock: 20, categoria: "Papelería" },
    { id: 2, nombre: "Calculadora científica", precio: 18.0, stock: 0, categoria: "Electrónica" },
    { id: 3, nombre: "Lapicero azul", precio: 0.4, stock: 100, categoria: "Papelería" },
    { id: 4, nombre: "Memoria USB 32 GB", precio: 9.75, stock: 8, categoria: "Electrónica" },
  ];

  catalogo.push({ id: 5, nombre: "Mochila escolar", precio: 22.5, stock: 6, categoria: "Accesorios" });

  const conExistencias: Producto[] = catalogo.filter((p: Producto) => p.stock > 0);
  console.log("Productos con existencias:");
  conExistencias.forEach((p: Producto) => {
    console.log(`  ${p.id}. ${p.nombre} (${p.stock} unidades)`);
  });

  const carrito: ItemCarrito[] = [
    { productoId: 1, cantidad: 3 },
    { productoId: 4, cantidad: 1 },
    { productoId: 5, cantidad: 2 },
  ];

  const detalle: DetallePedido[] = carrito.map((item: ItemCarrito): DetallePedido => {
    const producto: Producto | undefined = buscarProductoPorId(catalogo, item.productoId);
    if (producto === undefined) {
      return { nombre: "Producto no encontrado", cantidad: item.cantidad, subtotal: 0 };
    }
    return {
      nombre: producto.nombre,
      cantidad: item.cantidad,
      subtotal: producto.precio * item.cantidad,
    };
  });

  const total: number = detalle.reduce(
    (acumulado: number, linea: DetallePedido) => acumulado + linea.subtotal,
    0
  );

  carrito.forEach((item: ItemCarrito) => {
    const producto: Producto | undefined = buscarProductoPorId(catalogo, item.productoId);
    if (producto !== undefined) {
      producto.stock -= item.cantidad;
    }
  });

  console.log("Detalle del pedido:");
  detalle.forEach((linea: DetallePedido) => {
    console.log(`  ${linea.nombre} x ${linea.cantidad} = $${linea.subtotal.toFixed(2)}`);
  });
  console.log(`Total del pedido: $${total.toFixed(2)}`);

  console.log("Existencias actualizadas:");
  catalogo.forEach((p: Producto) => {
    console.log(`  ${p.nombre}: ${p.stock}`);
  });
  console.log("");
}

// Ejercicio 2: Gestión de turnos de pacientes
interface Paciente {
  id: number;
  nombre: string;
  motivo: string;
}

function ejercicio2(): void {
  console.log("=== EJERCICIO 2: Turnos de pacientes ===");

  const cola: Paciente[] = [
    { id: 1, nombre: "Rosa Alvarado", motivo: "Control de presión" },
    { id: 2, nombre: "Pedro Menjívar", motivo: "Dolor de espalda" },
    { id: 3, nombre: "Lucía Funes", motivo: "Vacunación" },
    { id: 4, nombre: "Mario Cruz", motivo: "Fiebre" },
  ];

  const mostrarCola = (titulo: string): void => {
    console.log(`${titulo}: ${cola.map((p: Paciente) => p.nombre).join(" | ")}`);
  };

  mostrarCola("Cola inicial");

  cola.push({ id: 5, nombre: "Ana Portillo", motivo: "Consulta general" });

  cola.unshift({ id: 6, nombre: "Jorge Rivas", motivo: "Emergencia: herida profunda" });
  mostrarCola("Después de push y unshift");

  const llamado: Paciente | undefined = cola.shift();
  if (llamado !== undefined) {
    console.log(`Pasa al consultorio: ${llamado.nombre}`);
  }

  const cancelado: Paciente | undefined = cola.pop();
  if (cancelado !== undefined) {
    console.log(`Turno cancelado: ${cancelado.nombre}`);
  }
  mostrarCola("Después de shift y pop");

  cola.splice(1, 0, { id: 7, nombre: "Doña Carmen Guzmán", motivo: "Atención preferencial" });
  mostrarCola("Después de insertar con splice");

  const derivados: Paciente[] = cola.splice(2, 1);
  if (derivados.length > 0) {
    console.log(`Derivado a otro centro médico: ${derivados[0].nombre}`);
  }
  mostrarCola("Después de la derivación");

  const largoAntes: number = cola.length;
  const proximos: Paciente[] = cola.slice(0, 2);
  console.log(`Próximos dos: ${proximos.map((p: Paciente) => p.nombre).join(" y ")}`);
  mostrarCola("Cola completa");
  console.log(`Largo antes de slice: ${largoAntes}, después: ${cola.length} (la copia no modificó la lista)`);
  console.log("");
}

// Ejercicio 3: Gestión de inscripciones a talleres
interface Taller {
  id: number;
  nombre: string;
  costo: number;
  cupos: number;
}

interface Inscripcion {
  tallerId: number;
  participantes: number;
}

interface ResumenInscripcion {
  nombre: string;
  participantes: number;
  subtotal: number;
}

function buscarTallerPorId(talleres: Taller[], id: number): Taller | undefined {
  return talleres.find((t: Taller) => t.id === id);
}

function ejercicio3(): void {
  console.log("=== EJERCICIO 3: Inscripciones a talleres ===");

  const talleres: Taller[] = [
    { id: 1, nombre: "Introducción a Python", costo: 15, cupos: 10 },
    { id: 2, nombre: "Diseño de interfaces", costo: 20, cupos: 0 },
    { id: 3, nombre: "Bases de datos básicas", costo: 18, cupos: 5 },
    { id: 4, nombre: "Redacción de informes", costo: 8, cupos: 12 },
  ];

  talleres.push({ id: 5, nombre: "Excel para estudiantes", costo: 10, cupos: 15 });

  const disponibles: Taller[] = talleres.filter((t: Taller) => t.cupos > 0);
  console.log("Talleres con cupos disponibles:");
  disponibles.forEach((t: Taller) => {
    console.log(`  ${t.id}. ${t.nombre} (${t.cupos} cupos, $${t.costo.toFixed(2)} por persona)`);
  });

  const inscripciones: Inscripcion[] = [
    { tallerId: 1, participantes: 4 },
    { tallerId: 5, participantes: 3 },
  ];

  const resumen: ResumenInscripcion[] = inscripciones.map((ins: Inscripcion): ResumenInscripcion => {
    const taller: Taller | undefined = buscarTallerPorId(talleres, ins.tallerId);
    if (taller === undefined) {
      return { nombre: "Taller no encontrado", participantes: ins.participantes, subtotal: 0 };
    }
    return {
      nombre: taller.nombre,
      participantes: ins.participantes,
      subtotal: taller.costo * ins.participantes,
    };
  });

  const total: number = resumen.reduce(
    (acumulado: number, linea: ResumenInscripcion) => acumulado + linea.subtotal,
    0
  );

  inscripciones.forEach((ins: Inscripcion) => {
    const taller: Taller | undefined = buscarTallerPorId(talleres, ins.tallerId);
    if (taller !== undefined) {
      taller.cupos -= ins.participantes;
    }
  });

  console.log("Resumen de inscripciones:");
  resumen.forEach((linea: ResumenInscripcion) => {
    console.log(`  ${linea.nombre}: ${linea.participantes} participantes = $${linea.subtotal.toFixed(2)}`);
  });
  console.log(`Total a pagar: $${total.toFixed(2)}`);

  console.log("Cupos restantes:");
  talleres.forEach((t: Taller) => {
    console.log(`  ${t.nombre}: ${t.cupos}`);
  });
  console.log("");
}

// Ejercicio 4: Solicitudes de soporte técnico
interface Solicitud {
  id: number;
  estudiante: string;
  problema: string;
}

function ejercicio4(): void {
  console.log("=== EJERCICIO 4: Solicitudes de soporte ===");

  const fila: Solicitud[] = [
    { id: 1, estudiante: "Karla Mejía", problema: "No abre el entorno de programación" },
    { id: 2, estudiante: "Daniel Ortiz", problema: "Sin acceso a internet" },
    { id: 3, estudiante: "Sofía Lazo", problema: "Error al compilar TypeScript" },
    { id: 4, estudiante: "Erick Pineda", problema: "Contraseña bloqueada" },
  ];

  const mostrarFila = (titulo: string): void => {
    console.log(`${titulo}: ${fila.map((s: Solicitud) => s.estudiante).join(" | ")}`);
  };

  mostrarFila("Fila inicial");
  fila.push({ id: 5, estudiante: "Nelson Rivas", problema: "Impresora sin conexión" });

  fila.unshift({ id: 6, estudiante: "Gabriela Díaz", problema: "Urgente: examen en línea no carga" });
  mostrarFila("Después de push y unshift");

  const atendida: Solicitud | undefined = fila.shift();
  if (atendida !== undefined) {
    console.log(`Se atiende a: ${atendida.estudiante} (${atendida.problema})`);
  }

  const resuelta: Solicitud | undefined = fila.pop();
  if (resuelta !== undefined) {
    console.log(`Retirada por resolver su problema: ${resuelta.estudiante}`);
  }
  mostrarFila("Después de shift y pop");

  fila.splice(1, 0, { id: 7, estudiante: "Prof. Hernández", problema: "Prioritaria: proyector del aula" });
  mostrarFila("Después de insertar con splice");


  const reasignadas: Solicitud[] = fila.splice(3, 1);
  if (reasignadas.length > 0) {
    console.log(`Reasignada a otro técnico: ${reasignadas[0].estudiante}`);
  }
  mostrarFila("Después de reasignar");

  const largoAntes: number = fila.length;
  const proximas: Solicitud[] = fila.slice(0, 2);
  console.log(`Próximas dos: ${proximas.map((s: Solicitud) => s.estudiante).join(" y ")}`);
  mostrarFila("Fila completa");
  console.log(`Largo antes de slice: ${largoAntes}, después: ${fila.length}`);
  console.log("");
}

ejercicio1();
ejercicio2();
ejercicio3();
ejercicio4();