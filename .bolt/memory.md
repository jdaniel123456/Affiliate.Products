# Project memory

## Product intent & audience

- **ElectroSantiago** (antes Casa en Marcha) — catálogo (mostrador) de productos en Santiago de Cuba, ahora organizado en **apartados**.
- Público: compradores locales en móvil, sin cuentas, sin carrito, sin pagos, sin backend.
- Single-page static site: HTML, CSS, vanilla JS only.

## Brand personality & voice

- Confiable, práctico, cubano; evitar estética de tienda extranjera o lujosa.
- Copy en español sencillo, botones con verbos directos («Solicitar compra», «Descripción», «Volver», «Entrar»).

## Visual design & UX direction

- Fondo claro (crema), acentos rojo y tinta oscura; tipografía y botones grandes y táctiles; sin adornos. Mobile-first.
- Portada: nombre del sitio + frase «Los mejores precios de productos en Santiago de Cuba»; debajo, tarjetas de apartado con foto de portada, nombre y conteo de productos.
- Al pulsar un apartado: vista solo con sus productos (foto, nombre, precio, «Descripción» desplegable, «Solicitar compra» vía `tel:`) y botón «Volver».
- Franja fina superior «Administrar» que abre vista admin (login con campo + Entrar).
- Etiqueta «Ejemplo» en productos y apartados de demostración.

## Decisions, constraints & rationale

- Productos **y apartados** persistidos en `localStorage`; fotos subidas también en navegador.
- `const TELEFONO = ""` al inicio de `main.js`: único lugar para el número; si está vacío el botón muestra «Número pendiente» y no llama. No inventar números.
- `const CONTRASENA = "Daniel.2006"` en `main.js` (junto a TELEFONO); login fallido → aviso corto, sin abrir admin.
- Admin: gestionar apartados (crear, renombrar, foto de portada subida desde el dispositivo, reordenar con Subir/Bajar, quitar) + añadir/editar/borrar/reordenar productos con campo de apartado.
- Al eliminar un apartado: preguntar si mover sus productos a otro apartado o borrarlos (evitar pérdidas por sorpresa).
- Migración automática de datos antiguos: productos sin apartado van al primero; backups «Descargar/Restaurar copia» incluyen apartados y siguen aceptando copias antiguas.
- Seed: apartados de ejemplo Refrigeradores, Bicicletas, Equipos de cocina (borrables/renombrables); nevera en Refrigeradores, ventilador en Equipos de cocina; Bicicletas vacía con aviso amable.
- Excluido explícitamente: carrito, pagos, cuentas de cliente, afiliados, React, backend, BD, login de visitantes.

## Open questions & assumptions

- Número de teléfono real pendiente (el dueño lo rellenará en `TELEFONO`); precios de ejemplo quedan como marcadores.
- Contraseña inicial `Daniel.2006` asume que el dueño la cambiará.
- Pendiente decidir: apartado vacío ¿se muestra con «0 productos» u oculto? (pregunta hecha al usuario).
- Persistencia en localStorage implica pérdida si se limpian datos del navegador; mitigado con backups descargables.