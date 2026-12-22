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

  const boton = document.querySelector(".header__toggle");
  const menu = document.getElementById("menu-principal");
  if (!boton || !menu) {
    return;
  }

  document.documentElement.classList.add("js");

  function cambiarMenu(abrir) {
    menu.classList.toggle("is-open", abrir);
    boton.classList.toggle("is-open", abrir);
    boton.setAttribute("aria-expanded", String(abrir));
    boton.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
  }

  boton.addEventListener("click", function () {
    cambiarMenu(boton.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && menu.classList.contains("is-open")) {
      cambiarMenu(false);
      boton.focus();
    }
  });
})();
