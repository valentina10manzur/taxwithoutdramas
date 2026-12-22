// Cuando escribo en #ingresos
        // CUOTA según el tramo de ingresos
        // IRPF = 15 % de ingresos MENOS cuota
        // NETO = ingresos MENOS cuota MENOS IRPF
        // los tres se ESCRIBEN en #resultado-cuota, #resultado-irpf y #resultado-neto
// Cuando pulso ENTER en .calculator__panel
        // NO recarga la página, solo recalcula
// Sin JS se ve el ejemplo de 2.500 € del HTML

(function () {
  "use strict";

  const formulario = document.querySelector(".calculator__panel");
  const campoIngresos = document.getElementById("ingresos");
  const salidaCuota = document.getElementById("resultado-cuota");
  const salidaIrpf = document.getElementById("resultado-irpf");
  const salidaNeto = document.getElementById("resultado-neto");
  if (
    !formulario ||
    !campoIngresos ||
    !salidaCuota ||
    !salidaIrpf ||
    !salidaNeto
  ) {
    return;
  }

  function calcularCuota(ingresos) {
    if (ingresos < 900) {
      return 230;
    }
    if (ingresos < 1700) {
      return 294;
    }
    if (ingresos < 3200) {
      return 370;
    }
    return 440;
  }

  function actualizarResultados() {
    const ingresos = Number(campoIngresos.value) || 0;
    const cuota = calcularCuota(ingresos);
    const irpf = Math.round(Math.max(0, ingresos - cuota) * 0.15);
    const neto = ingresos - cuota - irpf;
    salidaCuota.textContent = "− " + cuota + " €";
    salidaIrpf.textContent = "− " + irpf + " €";
    salidaNeto.textContent = neto + " €";
  }

  campoIngresos.addEventListener("input", actualizarResultados);

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    actualizarResultados();
  });

  actualizarResultados();
})();
