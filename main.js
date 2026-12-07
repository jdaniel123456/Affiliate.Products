import './style.css'

// ============================================================
// DATOS QUE PUEDES CAMBIAR AQUÍ
// ============================================================

// Escribe aquí tu número, con el código de país y sin espacios.
// Ejemplo: const TELEFONO = "5351234567";
const TELEFONO = "";

// Contraseña para entrar a «Administrar».
const CONTRASENA = "Daniel.2006";

// ============================================================
// A partir de aquí no hace falta tocar nada.
// ============================================================

const CLAVE_DATOS = "casa-en-marcha-datos";
const CLAVE_PRODUCTOS_VIEJO = "casa-en-marcha-productos";
const CLAVE_SESION = "casa-en-marcha-admin";

const apartadosPorDefecto = [
  {
    id: "ap-refrigeradores",
    nombre: "Refrigeradores",
    foto: "https://images.pexels.com/photos/38853682/pexels-photo-38853682.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ejemplo: true,
  },
  {
    id: "ap-bicicletas",
    nombre: "Bicicletas",
    foto: "https://images.pexels.com/photos/31256734/pexels-photo-31256734.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ejemplo: true,
  },
  {
    id: "ap-equipos",
    nombre: "Equipos de cocina",
    foto: "https://images.pexels.com/photos/4509047/pexels-photo-4509047.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    ejemplo: true,
  },
];

const productosPorDefecto = [
  {
    id: "ejemplo-1",
    nombre: "Nevera (ejemplo)",
    precio: "12 000 CUP",
    descripcion:
      "Nevera en buen estado, enfría bien y tiene buen espacio interior. Producto de ejemplo: puedes borrarlo cuando publiques el tuyo.",
    foto: "https://images.pexels.com/photos/38853682/pexels-photo-38853682.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    apartadoId: "ap-refrigeradores",
    ejemplo: true,
  },
  {
    id: "ejemplo-2",
    nombre: "Ventilador (ejemplo)",
    precio: "",
    descripcion:
      "Ventilador de mesa, funciona perfectamente. Producto de ejemplo: puedes borrarlo cuando publiques el tuyo.",
    foto: "https://images.pexels.com/photos/3675622/pexels-photo-3675622.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    apartadoId: "ap-equipos",
    ejemplo: true,
  },
];

const lista = document.getElementById("lista-productos");
const avisoVacio = document.getElementById("aviso-vacio");
const vistaPortada = document.getElementById("vista-portada");
const vistaApartado = document.getElementById("vista-apartado");
const listaApartados = document.getElementById("lista-apartados");
const avisoSinApartados = document.getElementById("aviso-sin-apartados");
const tituloApartado = document.getElementById("titulo-apartado");
const botonVolver = document.getElementById("boton-volver");
const zonaLogin = document.getElementById("zona-login");
const zonaSesion = document.getElementById("zona-sesion");
const zonaFormulario = document.getElementById("zona-formulario");
const zonaApartadosForm = document.getElementById("zona-apartados-form");
const formLogin = document.getElementById("form-login");
const campoContrasena = document.getElementById("campo-contrasena");
const avisoLogin = document.getElementById("aviso-login");
const formProducto = document.getElementById("form-producto");
const campoNombre = document.getElementById("campo-nombre");
const campoPrecio = document.getElementById("campo-precio");
const campoApartado = document.getElementById("campo-apartado");
const campoDescripcion = document.getElementById("campo-descripcion");
const campoFoto = document.getElementById("campo-foto");
const vistaPrevia = document.getElementById("vista-previa");
const imagenPrevia = document.getElementById("imagen-previa");
const tituloFormulario = document.getElementById("titulo-formulario");
const botonGuardar = document.getElementById("boton-guardar");
const botonCancelar = document.getElementById("boton-cancelar");
const formApartado = document.getElementById("form-apartado");
const campoApartadoNombre = document.getElementById("campo-apartado-nombre");
const campoApartadoFoto = document.getElementById("campo-apartado-foto");
const vistaPreviaApartado = document.getElementById("vista-previa-apartado");
const imagenPreviaApartado = document.getElementById("imagen-previa-apartado");
const tituloApartadosForm = document.getElementById("titulo-apartados-form");
const botonGuardarApartado = document.getElementById("boton-guardar-apartado");
const botonCancelarApartado = document.getElementById("boton-cancelar-apartado");
const botonSalir = document.getElementById("boton-salir");
const botonCopia = document.getElementById("boton-copia");
const entradaCopia = document.getElementById("entrada-copia");

let apartados = [];
let productos = [];
let adminAbierto = sessionStorage.getItem(CLAVE_SESION) === "si";
let apartadoAbierto = null;
let idEditando = null;
let fotoPendiente = null;
let idEditandoApartado = null;
let fotoApartadoPendiente = null;

function cargarDatos() {
  try {
    const guardado = localStorage.getItem(CLAVE_DATOS);
    if (guardado) {
      const datos = JSON.parse(guardado);
      apartados = Array.isArray(datos.apartados)
        ? datos.apartados.filter((a) => a && typeof a.nombre === "string")
        : apartadosPorDefecto.map((a) => ({ ...a }));
      productos = Array.isArray(datos.productos)
        ? datos.productos.filter((p) => p && typeof p.nombre === "string")
        : productosPorDefecto.map((p) => ({ ...p }));
      return;
    }
  } catch {
    // Datos dañados: caer al siguiente bloque.
  }

  // Migración desde la versión anterior (solo productos, sin apartados).
  try {
    const viejo = localStorage.getItem(CLAVE_PRODUCTOS_VIEJO);
    if (viejo) {
      const datos = JSON.parse(viejo);
      if (Array.isArray(datos) && datos.length > 0) {
        apartados = apartadosPorDefecto.map((a) => ({ ...a }));
        productos = datos
          .filter((p) => p && typeof p.nombre === "string")
          .map((p) => ({ ...p, apartadoId: apartados[0].id }));
        guardarDatos();
        return;
      }
    }
  } catch {
    // Datos dañados: usar los de ejemplo.
  }

  apartados = apartadosPorDefecto.map((a) => ({ ...a }));
  productos = productosPorDefecto.map((p) => ({ ...p }));
  guardarDatos();
}

function guardarDatos() {
  localStorage.setItem(
    CLAVE_DATOS,
    JSON.stringify({ apartados, productos })
  );
}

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

  apartados.forEach((ap, indice) => {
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

    if (adminAbierto) {
      const acciones = document.createElement("div");
      acciones.className = "acciones-apartado";
      acciones.appendChild(botonAdmin("Editar", "boton-mini boton-suave", () => abrirFormularioEdicionApartado(ap)));
      acciones.appendChild(botonAdmin("Subir", "boton-mini", () => moverApartado(indice, -1)));
      acciones.appendChild(botonAdmin("Bajar", "boton-mini", () => moverApartado(indice, 1)));
      acciones.appendChild(botonAdmin("Borrar", "boton-mini boton-peligro", () => quitarApartado(ap)));
      tarjeta.appendChild(acciones);
    }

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

  listaProductos.forEach((producto, indice) => {
    lista.appendChild(crearFichaProducto(producto, indice));
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function crearFichaProducto(producto, indice) {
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
  if (TELEFONO) {
    botonSolicitar.href = `tel:${TELEFONO}`;
    botonSolicitar.textContent = "Solicitar compra";
  } else {
    botonSolicitar.href = "#";
    botonSolicitar.classList.add("boton-desactivado");
    botonSolicitar.textContent = "Número pendiente";
    botonSolicitar.setAttribute("aria-disabled", "true");
    botonSolicitar.addEventListener("click", (e) => e.preventDefault());
  }

  botones.appendChild(botonSolicitar);

  if (adminAbierto) {
    botones.appendChild(botonAdmin("Editar", "boton-suave", () => abrirFormularioEdicionProducto(producto)));
    botones.appendChild(botonAdmin("Subir", "boton-mini", () => moverProducto(indice, -1)));
    botones.appendChild(botonAdmin("Bajar", "boton-mini", () => moverProducto(indice, 1)));
    botones.appendChild(botonAdmin("Borrar", "boton-peligro", () => borrarProducto(producto)));
  }

  ficha.appendChild(foto);
  ficha.appendChild(cuerpo);
  ficha.appendChild(botones);
  return ficha;
}

function botonAdmin(texto, clases, accion) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = `boton ${clases}`;
  boton.textContent = texto;
  boton.addEventListener("click", accion);
  return boton;
}

function actualizarVista() {
  if (apartadoAbierto && apartadoPorId(apartadoAbierto)) {
    abrirApartado(apartadoAbierto);
  } else {
    apartadoAbierto = null;
    if (adminAbierto) {
      mostrarPortada();
    } else {
      mostrarPortada();
    }
  }
}

/* ================= Productos (admin) ================= */

function moverProducto(indice, direccion) {
  const listaProductos = productosDeApartado(apartadoAbierto);
  const producto = listaProductos[indice];
  const vecino = listaProductos[indice + direccion];
  if (!producto || !vecino) return;
  const iGlobal = productos.indexOf(producto);
  const jGlobal = productos.indexOf(vecino);
  productos[iGlobal] = vecino;
  productos[jGlobal] = producto;
  guardarDatos();
  actualizarVista();
}

function borrarProducto(producto) {
  if (!confirm(`¿Borrar «${producto.nombre}»? Esta acción no se puede deshacer.`)) return;
  productos = productos.filter((p) => p.id !== producto.id);
  guardarDatos();
  actualizarVista();
}

function llenarSelectorApartados(idSeleccionado) {
  campoApartado.innerHTML = "";
  apartados.forEach((ap) => {
    const opcion = document.createElement("option");
    opcion.value = ap.id;
    opcion.textContent = ap.nombre;
    campoApartado.appendChild(opcion);
  });
  if (idSeleccionado) campoApartado.value = idSeleccionado;
}

function abrirFormularioEdicionProducto(producto) {
  idEditando = producto.id;
  tituloFormulario.textContent = "Editar producto";
  botonGuardar.textContent = "Guardar cambios";
  llenarSelectorApartados(producto.apartadoId);
  campoNombre.value = producto.nombre;
  campoPrecio.value = producto.precio || "";
  campoDescripcion.value = producto.descripcion || "";
  fotoPendiente = null;
  campoFoto.value = "";
  imagenPrevia.src = producto.foto || "";
  vistaPrevia.hidden = !producto.foto;
  zonaFormulario.hidden = false;
  zonaFormulario.scrollIntoView({ behavior: "smooth" });
  campoNombre.focus();
}

function abrirFormularioNuevoProducto(idApartado) {
  idEditando = null;
  tituloFormulario.textContent = "Añadir producto";
  botonGuardar.textContent = "Guardar producto";
  llenarSelectorApartados(idApartado || (apartados[0] && apartados[0].id));
  formProducto.reset();
  llenarSelectorApartados(idApartado || (apartados[0] && apartados[0].id));
  fotoPendiente = null;
  vistaPrevia.hidden = true;
  imagenPrevia.src = "";
}

campoFoto.addEventListener("change", () => {
  const archivo = campoFoto.files && campoFoto.files[0];
  if (!archivo) return;
  const lector = new FileReader();
  lector.onload = () => {
    fotoPendiente = lector.result;
    imagenPrevia.src = fotoPendiente;
    vistaPrevia.hidden = false;
  };
  lector.readAsDataURL(archivo);
});

formProducto.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = campoNombre.value.trim();
  if (!nombre) return;

  const datos = {
    nombre,
    precio: campoPrecio.value.trim(),
    descripcion: campoDescripcion.value.trim(),
    apartadoId: campoApartado.value || (apartados[0] && apartados[0].id),
    foto: fotoPendiente || "",
  };

  if (idEditando) {
    const indice = productos.findIndex((p) => p.id === idEditando);
    if (indice !== -1) {
      productos[indice] = { ...productos[indice], ...datos };
    }
  } else {
    productos.push({
      id: "p-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
      ...datos,
      ejemplo: false,
    });
  }

  guardarDatos();
  actualizarVista();
  abrirFormularioNuevoProducto(datos.apartadoId);
  zonaFormulario.hidden = true;
});

botonCancelar.addEventListener("click", () => {
  abrirFormularioNuevoProducto();
  zonaFormulario.hidden = true;
});

/* ================= Apartados (admin) ================= */

function moverApartado(indice, direccion) {
  const nuevoIndice = indice + direccion;
  if (nuevoIndice < 0 || nuevoIndice >= apartados.length) return;
  const tmp = apartados[indice];
  apartados[indice] = apartados[nuevoIndice];
  apartados[nuevoIndice] = tmp;
  guardarDatos();
  mostrarPortada();
}

function quitarApartado(ap) {
  const listaProductos = productosDeApartado(ap.id);
  let mensaje = `¿Quitar el apartado «${ap.nombre}»?`;
  if (listaProductos.length > 0) {
    mensaje += ` Tiene ${listaProductos.length} ${listaProductos.length === 1 ? "producto" : "productos"}: se moverán al primer apartado que quede, o puedes borrarlos.`;
  }
  if (!confirm(mensaje)) return;

  const borrarProductos = confirm(
    "Si aceptas, se BORRARÁN también sus productos. Si cancelas, los productos se moverán al primer apartado que quede."
  );

  apartados = apartados.filter((a) => a.id !== ap.id);
  if (borrarProductos) {
    productos = productos.filter((p) => p.apartadoId !== ap.id);
  } else if (apartados.length > 0) {
    productos.forEach((p) => {
      if (p.apartadoId === ap.id) p.apartadoId = apartados[0].id;
    });
  } else {
    productos = productos.filter((p) => p.apartadoId !== ap.id);
  }

  if (apartadoAbierto === ap.id) apartadoAbierto = null;
  guardarDatos();
  actualizarVista();
}

function abrirFormularioEdicionApartado(ap) {
  idEditandoApartado = ap.id;
  tituloApartadosForm.textContent = "Editar apartado";
  botonGuardarApartado.textContent = "Guardar cambios";
  campoApartadoNombre.value = ap.nombre;
  fotoApartadoPendiente = null;
  campoApartadoFoto.value = "";
  imagenPreviaApartado.src = ap.foto || "";
  vistaPreviaApartado.hidden = !ap.foto;
  zonaApartadosForm.hidden = false;
  zonaApartadosForm.scrollIntoView({ behavior: "smooth" });
  campoApartadoNombre.focus();
}

function abrirFormularioNuevoApartado() {
  idEditandoApartado = null;
  tituloApartadosForm.textContent = "Nuevo apartado";
  botonGuardarApartado.textContent = "Guardar apartado";
  formApartado.reset();
  fotoApartadoPendiente = null;
  vistaPreviaApartado.hidden = true;
  imagenPreviaApartado.src = "";
}

campoApartadoFoto.addEventListener("change", () => {
  const archivo = campoApartadoFoto.files && campoApartadoFoto.files[0];
  if (!archivo) return;
  const lector = new FileReader();
  lector.onload = () => {
    fotoApartadoPendiente = lector.result;
    imagenPreviaApartado.src = fotoApartadoPendiente;
    vistaPreviaApartado.hidden = false;
  };
  lector.readAsDataURL(archivo);
});

formApartado.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = campoApartadoNombre.value.trim();
  if (!nombre) return;

  if (idEditandoApartado) {
    const ap = apartadoPorId(idEditandoApartado);
    if (ap) {
      ap.nombre = nombre;
      if (fotoApartadoPendiente) ap.foto = fotoApartadoPendiente;
    }
  } else {
    apartados.push({
      id: "ap-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
      nombre,
      foto: fotoApartadoPendiente || "",
      ejemplo: false,
    });
  }

  guardarDatos();
  actualizarVista();
  abrirFormularioNuevoApartado();
  zonaApartadosForm.hidden = true;
});

botonCancelarApartado.addEventListener("click", () => {
  abrirFormularioNuevoApartado();
  zonaApartadosForm.hidden = true;
});

/* ================= Sesión ================= */

formLogin.addEventListener("submit", (e) => {
  e.preventDefault();
  if (campoContrasena.value === CONTRASENA) {
    adminAbierto = true;
    sessionStorage.setItem(CLAVE_SESION, "si");
    avisoLogin.hidden = true;
    campoContrasena.value = "";
    activarModoAdmin();
  } else {
    avisoLogin.textContent = "Contraseña incorrecta.";
    avisoLogin.hidden = false;
    campoContrasena.value = "";
  }
});

botonSalir.addEventListener("click", () => {
  adminAbierto = false;
  sessionStorage.removeItem(CLAVE_SESION);
  activarModoCliente();
});

function activarModoAdmin() {
  zonaLogin.hidden = true;
  zonaSesion.hidden = false;
  abrirFormularioNuevoProducto();
  abrirFormularioNuevoApartado();
  zonaFormulario.hidden = false;
  zonaApartadosForm.hidden = false;
  apartadoAbierto = null;
  mostrarPortada();
}

function activarModoCliente() {
  zonaLogin.hidden = false;
  zonaSesion.hidden = true;
  zonaFormulario.hidden = true;
  zonaApartadosForm.hidden = true;
  abrirFormularioNuevoProducto();
  abrirFormularioNuevoApartado();
  apartadoAbierto = null;
  mostrarPortada();
}

/* ================= Copias de seguridad ================= */

botonCopia.addEventListener("click", () => {
  const contenido = JSON.stringify({ apartados, productos }, null, 2);
  const fecha = new Date().toISOString().slice(0, 10);
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(
    new Blob([contenido], { type: "application/json" })
  );
  enlace.download = `electrosantiago-${fecha}.json`;
  enlace.click();
  URL.revokeObjectURL(enlace.href);
});

entradaCopia.addEventListener("change", () => {
  const archivo = entradaCopia.files && entradaCopia.files[0];
  if (!archivo) return;
  const lector = new FileReader();
  lector.onload = () => {
    try {
      const datos = JSON.parse(lector.result);
      let nuevosApartados, nuevosProductos;

      if (Array.isArray(datos)) {
        // Copia antigua: solo productos, sin apartados.
        nuevosApartados = apartados;
        nuevosProductos = datos.filter((p) => p && typeof p.nombre === "string");
      } else if (datos && Array.isArray(datos.apartados) && Array.isArray(datos.productos)) {
        nuevosApartados = datos.apartados.filter((a) => a && typeof a.nombre === "string");
        nuevosProductos = datos.productos.filter((p) => p && typeof p.nombre === "string");
      } else {
        throw new Error("formato");
      }

      const idsValidos = new Set(nuevosApartados.map((a) => a.id));
      if (nuevosApartados.length > 0) {
        nuevosProductos.forEach((p) => {
          if (!idsValidos.has(p.apartadoId)) p.apartadoId = nuevosApartados[0].id;
        });
      }

      apartados = nuevosApartados;
      productos = nuevosProductos;
      guardarDatos();
      actualizarVista();
      alert("Copia restaurada correctamente.");
    } catch {
      alert("Ese archivo no es una copia válida de ElectroSantiago.");
    }
    entradaCopia.value = "";
  };
  lector.readAsText(archivo);
});

/* ================= Navegación e inicio ================= */

botonVolver.addEventListener("click", () => {
  apartadoAbierto = null;
  mostrarPortada();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

cargarDatos();

if (adminAbierto) {
  activarModoAdmin();
} else {
  activarModoCliente();
}
