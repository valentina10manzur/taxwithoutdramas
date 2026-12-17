// Cuando hago SUBMIT en .contact__form
        // REVISA todos los [required]
        // al campo que falla LE SET aria-invalid y LE SHOW su mensaje de error
        // SI alguno falla, el FOCO va al primero
        // SI todo está bien, HIDE .contact__form y SHOW .contact-success
// Cuando escribo en un campo, después del primer SUBMIT
        // REVISA solo ese campo
// Sin JS valida el navegador con required y type="email"

(function () {
  "use strict";

  const formulario = document.querySelector(".contact__form");
  const aviso = document.querySelector(".contact-success");
  if (!formulario || !aviso) {
    return;
  }

  const campos = formulario.querySelectorAll("[required]");
  const intentado = false;

  formulario.noValidate = true;

  function comprobarCampo(campo) {
    const idMensaje = campo.id + "-error";
    const mensaje = document.getElementById(idMensaje);
    const valido = campo.value.trim() !== "" && campo.checkValidity();
    campo.setAttribute("aria-invalid", String(!valido));
    if (valido) {
      campo.removeAttribute("aria-describedby");
    } else {
      campo.setAttribute("aria-describedby", idMensaje);
    }
    if (mensaje) {
      mensaje.hidden = valido;
    }
    return valido;
  }

  function primerCampoConError() {
    let primero = null;
    for (const campo of campos) {
      if (!comprobarCampo(campo) && !primero) {
        primero = campo;
      }
    }
    return primero;
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    intentado = true;
    const campoConError = primerCampoConError();
    if (campoConError) {
      campoConError.focus();
      return;
    }
    formulario.hidden = true;
    aviso.hidden = false;
    aviso.focus();
  });

  formulario.addEventListener("input", function (evento) {
    if (intentado && evento.target.required) {
      comprobarCampo(evento.target);
    }
  });
})();
