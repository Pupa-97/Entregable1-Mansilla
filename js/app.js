const IVA = 0.21;
const DESCUENTOS = {
  "CHECK10": 0.10,
  "AMIGX15": 0.15,
};

const catalogo = [
  { id: 1, nombre: "Perfume Rouge 50ml", precio: 35000 },
  { id: 2, nombre: "Labial Mate - Rubí", precio: 8500 },
  { id: 3, nombre: "Crema Humectante 200ml", precio: 12000 },
  { id: 4, nombre: "Delineador Líquido", precio: 6000 },
  { id: 5, nombre: "Set Brochas x5", precio: 18000 },
];

let carrito = [];

function mostrarCatalogo() {
  console.clear();
  console.log("=== Catálogo Checkmate ===");
  catalogo.forEach((p) => {
    console.log(`#${p.id} - ${p.nombre} - $${p.precio}`);
  });
  console.log("==========================");
}

function solicitarSeleccion() {
  const idStr = prompt(
    "Ingresá el ID del producto que querés agregar al carrito (o Cancelar para salir):\n" +
    catalogo.map(p => `#${p.id} - ${p.nombre} ($${p.precio})`).join("\n")
  );
  if (idStr === null) return null;

  const id = Number(idStr);
  const producto = catalogo.find((p) => p.id === id);
  if (!producto) {
    alert("ID inválido. Probá de nuevo.");
    return solicitarSeleccion();
  }

  const cantStr = prompt(`¿Cuántas unidades de "${producto.nombre}" querés?`);
  if (cantStr === null) return null;

  const cantidad = Number(cantStr);
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    alert("Cantidad inválida. Ingresá un número entero mayor a 0.");
    return solicitarSeleccion();
  }

  return { producto, cantidad };
}

function agregarAlCarrito(producto, cantidad) {
  const existente = carrito.find((i) => i.producto.id === producto.id);
  if (existente) {
    existente.cantidad += cantidad;
  } else {
    carrito.push({ producto, cantidad });
  }
}

function calcularTotales(codigoDescuento) {
  
  let subtotal = 0;
  for (const item of carrito) {
    subtotal += item.producto.precio * item.cantidad;
  }

  const iva = subtotal * IVA;

  let descuento = 0;
  let codigoAplicado = null;
  if (codigoDescuento) {
    const porc = DESCUENTOS[codigoDescuento.toUpperCase()];
    if (porc) {
      descuento = subtotal * porc;
      codigoAplicado = codigoDescuento.toUpperCase();
    }
  }

  const total = subtotal + iva - descuento;

  return { subtotal, iva, descuento, total, codigoAplicado };
}

function mostrarResumen(totales) {
  console.log("\n=== Resumen del carrito ===");
  if (carrito.length === 0) {
    console.log("Aún no agregaste productos.");
    return;
  }

  carrito.forEach((i) => {
    console.log(
      `• ${i.producto.nombre} x${i.cantidad} — $${i.producto.precio * i.cantidad}`
    );
  });

  console.log("----------------------------");
  console.log(`Subtotal: $${totales.subtotal}`);
  console.log(`IVA (21%): $${totales.iva}`);
  if (totales.descuento > 0) {
    console.log(`Descuento (${totales.codigoAplicado}): -$${totales.descuento}`);
  }
  console.log(`TOTAL: $${totales.total}`);
  console.log("============================\n");
}

function solicitarDescuento() {
  const quiere = confirm("¿Tenés un código de descuento?");
  if (!quiere) return null;

  const codigo = prompt(
    "Ingresá tu código (ejemplos válidos: CHECK10, AMIGX15). Dejá vacío para omitir."
  );
  if (codigo === null || codigo.trim() === "") return null;

  const codigoUpper = codigo.trim().toUpperCase();
  if (!Object.keys(DESCUENTOS).includes(codigoUpper)) {
    alert("Código no válido. Se continuará sin descuento.");
    return null;
  }

  alert(`Código "${codigoUpper}" aplicado ✔️`);
  return codigoUpper;
}

function ejecutarSimulador() {
  mostrarCatalogo();

  while (true) {
    const seleccion = solicitarSeleccion();
    if (seleccion === null) break;

    agregarAlCarrito(seleccion.producto, seleccion.cantidad);

    const seguir = confirm("¿Querés agregar otro producto?");
    if (!seguir) break;
  }

  if (carrito.length === 0) {
    alert("No agregaste productos. ¡Hasta la próxima!");
    console.log("Sesión sin compras.");
    return;
  }

  const codigo = solicitarDescuento();

  const totales = calcularTotales(codigo);
  mostrarResumen(totales);

  const confirmar = confirm(
    `Total a pagar: $${totales.total}\n¿Confirmás la compra?`
  );

  if (confirmar) {
    alert("¡Gracias por tu compra en Checkmate! 🖤");
    console.log("Compra confirmada.", { carrito, totales });
  } else {
    alert("Operación cancelada. Tu carrito se conservó en memoria.");
    console.log("Compra cancelada por el usuario.", { carrito, totales });
  }
}

console.log("Bienvenida/o al Simulador de Compras de Checkmate.");
console.log("Consejo: si querés reiniciar el flujo, recargá la página.");
ejecutarSimulador();