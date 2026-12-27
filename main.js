// ============================================================
// DATOS QUE PUEDES CAMBIAR AQUÍ
// ============================================================

// Número de WhatsApp para contactar por cada producto, con el código de país y sin espacios.
const WHATSAPP = "5353792048";

// ============================================================
// A partir de aquí no hace falta tocar nada.
// ============================================================

// Catálogo generado desde la carpeta productos/.
const catalogo = window.CATALOGO || { apartados: [], productos: [] };
const apartados = (catalogo.apartados || []).map((a) => ({ ...a }));
const productos = (catalogo.productos || []).map((p) => ({ ...p }));

const lista = document.getElementById("lista-productos");
const avisoVacio = document.getElementById("aviso-vacio");
const vistaPortada = document.getElementById("vista-portada");
const vistaApartado = document.getElementById("vista-apartado");
const listaApartados = document.getElementById("lista-apartados");
const avisoSinApartados = document.getElementById("aviso-sin-apartados");
const tituloApartado = document.getElementById("titulo-apartado");
const botonVolver = document.getElementById("boton-volver");

let apartadoAbierto = null;

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function textoPrecio(precio) {
  return precio && precio.trim() ? precio.trim() : "Precio a consultar";
}

function apartadoPorId(id) {
  return apartados.find((a) => a.id === id) || null;
}

function productosDeApartado(id) {
  return productos.filter((p) => p.apartadoId === id);
}

/* ================= Portada y vistas ================= */

function mostrarPortada() {
  apartadoAbierto = null;
  vistaPortada.hidden = false;
  vistaApartado.hidden = true;
  listaApartados.innerHTML = "";
  avisoSinApartados.hidden = apartados.length > 0;

  apartados.forEach((ap) => {
    const cantidad = productosDeApartado(ap.id).length;
    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "tarjeta-apartado";
    tarjeta.addEventListener("click", () => abrirApartado(ap.id));

    const foto = document.createElement("img");
    foto.className = "foto-apartado";
    foto.src = ap.foto;
    foto.alt = ap.nombre;
    foto.loading = "lazy";

    const cuerpo = document.createElement("div");
    cuerpo.className = "cuerpo-apartado";
    cuerpo.innerHTML = `
      ${ap.ejemplo ? '<span class="etiqueta-ejemplo">Ejemplo</span>' : ""}
      <h2 class="nombre-apartado">${escapar(ap.nombre)}</h2>
      <p class="conteo">${cantidad} ${cantidad === 1 ? "producto" : "productos"}</p>
    `;

    tarjeta.appendChild(foto);
    tarjeta.appendChild(cuerpo);
    listaApartados.appendChild(tarjeta);
  });
}

function abrirApartado(id) {
  apartadoAbierto = id;
  vistaPortada.hidden = true;
  vistaApartado.hidden = false;
  const ap = apartadoPorId(id);
  tituloApartado.textContent = ap ? ap.nombre : "Apartado";

  const listaProductos = productosDeApartado(id);
  lista.innerHTML = "";
  avisoVacio.hidden = listaProductos.length > 0;

  listaProductos.forEach((producto) => {
    lista.appendChild(crearFichaProducto(producto));
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function crearFichaProducto(producto) {
  const ficha = document.createElement("article");
  ficha.className = "ficha";

  const foto = document.createElement("img");
  foto.className = "foto";
  foto.src = producto.foto;
  foto.alt = producto.nombre;
  foto.loading = "lazy";

  const cuerpo = document.createElement("div");
  cuerpo.className = "cuerpo";

  const etiqueta = producto.ejemplo
    ? '<span class="etiqueta-ejemplo">Ejemplo</span>'
    : "";

  const detalles = document.createElement("details");
  detalles.className = "detalles";
  const resumen = document.createElement("summary");
  resumen.className = "boton boton-suave";
  resumen.textContent = "Descripción";
  const textoDescripcion = document.createElement("p");
  textoDescripcion.className = "descripcion";
  textoDescripcion.textContent = producto.descripcion || "Sin descripción.";
  detalles.appendChild(resumen);
  detalles.appendChild(textoDescripcion);

  cuerpo.innerHTML = `
    ${etiqueta}
    <h3 class="nombre">${escapar(producto.nombre)}</h3>
    <p class="precio">${escapar(textoPrecio(producto.precio))}</p>
  `;
  cuerpo.appendChild(detalles);

  const botones = document.createElement("div");
  botones.className = "botones-ficha";

  const botonSolicitar = document.createElement("a");
  botonSolicitar.className = "boton boton-primario";
  botonSolicitar.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola, me interesa comprar: ${producto.nombre}`)}`;
  botonSolicitar.target = "_blank";
  botonSolicitar.rel = "noopener noreferrer";
  botonSolicitar.textContent = "Contactar";

  botones.appendChild(botonSolicitar);

  ficha.appendChild(foto);
  ficha.appendChild(cuerpo);
  ficha.appendChild(botones);
  return ficha;
}

/* ================= Navegación e inicio ================= */

botonVolver.addEventListener("click", () => {
  apartadoAbierto = null;
  mostrarPortada();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

mostrarPortada();
