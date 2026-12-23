// Cuando hago CLICK en .header__toggle
        // SI el menú está cerrado, a #menu-principal LE ADD is-open
        // SI está abierto, a #menu-principal LE REMOVE is-open
        // .header__toggle CAMBIA aria-expanded y aria-label
// Cuando pulso ESCAPE con el menú abierto
        // a #menu-principal LE REMOVE is-open
        // el FOCO vuelve a .header__toggle
// Sin JS el menú se ve abierto
        // a <html> LE ADD js SOLO si existen el botón y el menú

(function () {
  "use strict";

  // La cabecera contiene el botón y el menú
  const cabecera = document.querySelector(".header");
  // Si no está la cabecera, el script no sigue
  if (!cabecera) {
    return;
  }

  const boton = cabecera.querySelector(".header__toggle");
  const menu = cabecera.querySelector("#menu-principal");
  // Si falta el botón o el menú, el script no sigue
  if (!boton || !menu) {
    return;
  }

  // Avisa al CSS de que hay JavaScript
  document.documentElement.classList.add("js");

  // Abre o cierra el menú y actualiza el botón
  function cambiarMenu(abrir) {
    // La clase is-open muestra u oculta el menú
    menu.classList.toggle("is-open", abrir);
    boton.classList.toggle("is-open", abrir);
    // Indica si el menú está abierto y qué hace el botón
    boton.setAttribute("aria-expanded", String(abrir));
    boton.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
  }

  // Al hacer clic, cambia el menú al estado contrario
  function clickHandler() {
    cambiarMenu(boton.getAttribute("aria-expanded") !== "true");
  }

  // Al pulsar Escape, cierra el menú si está abierto
  function keydownHandler(evento) {
    if (evento.key === "Escape" && menu.classList.contains("is-open")) {
      cambiarMenu(false);
      // Devuelve el foco al botón
      boton.focus();
    }
  }

  // Eventos
  boton.addEventListener("click", clickHandler);
  document.addEventListener("keydown", keydownHandler);
})();
