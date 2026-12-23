// Cuando hago SUBMIT en .contact__form
        // REVISA todos los [required]
        // al campo que falla LE SET aria-invalid y LE SHOW su mensaje de error
        // SI alguno falla, el FOCO va al primero
        // SI todo está bien, HIDE .contact__form y SHOW .contact-success
// Cuando escribo en un campo, después del primer SUBMIT
        // REVISA solo ese campo
// Sin JS valida el navegador con required

(function () {
  "use strict";

  // La sección contiene el formulario y el aviso
  const contacto = document.querySelector(".contact");
  // Si no está la sección, el script no sigue
  if (!contacto) {
    return;
  }

  const formulario = contacto.querySelector(".contact__form");
  const aviso = contacto.querySelector(".contact-success");
  // Si falta el formulario o el aviso, el script no sigue
  if (!formulario || !aviso) {
    return;
  }

  // Campos obligatorios
  const campos = formulario.querySelectorAll("[required]");
  // Indica si ya se ha intentado enviar el formulario
  let isIntentado = false;

  // Desactiva la validación del navegador para usar la nuestra
  formulario.noValidate = true;

  // Revisa un campo y muestra u oculta su error
  function comprobarCampo(campo) {
    const idMensaje = campo.id + "-error";
    const mensaje = formulario.querySelector("#" + idMensaje);
    // Es válido si no está vacío y el navegador lo da por bueno
    const isValido = campo.value.trim() !== "" && campo.checkValidity();
    // Avisa a los lectores de pantalla de si hay error
    campo.setAttribute("aria-invalid", String(!isValido));
    // Une el campo con su mensaje solo cuando hay error
    if (isValido) {
      campo.removeAttribute("aria-describedby");
    } else {
      campo.setAttribute("aria-describedby", idMensaje);
    }
    // Oculta el mensaje si el campo es válido y lo muestra si no
    if (mensaje) {
      mensaje.hidden = isValido;
    }
    return isValido;
  }

  // Revisa todos los campos y devuelve el primero con error
  function primerCampoConError() {
    let primero = null;
    campos.forEach(function (campo) {
      if (!comprobarCampo(campo) && !primero) {
        primero = campo;
      }
    });
    return primero;
  }

  // Al enviar, revisa los campos y muestra el aviso si están bien
  function submitHandler(evento) {
    // Evita que se recargue la página
    evento.preventDefault();
    isIntentado = true;
    const campoConError = primerCampoConError();
    // Si hay un error, lleva el foco a ese campo y no sigue
    if (campoConError) {
      campoConError.focus();
      return;
    }
    // Oculta el formulario y muestra el aviso
    formulario.hidden = true;
    aviso.hidden = false;
    aviso.focus();
  }

  // Al escribir, vuelve a revisar ese campo
  function inputHandler(evento) {
    if (isIntentado && evento.target.required) {
      comprobarCampo(evento.target);
    }
  }

  // Eventos
  formulario.addEventListener("submit", submitHandler);
  formulario.addEventListener("input", inputHandler);
})();
