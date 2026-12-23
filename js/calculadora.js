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

  // El formulario contiene el campo y los resultados
  const formulario = document.querySelector(".calculator__panel");
  // Si no está el formulario, el script no sigue
  if (!formulario) {
    return;
  }

  const campoIngresos = formulario.querySelector("#ingresos");
  const salidaCuota = formulario.querySelector("#resultado-cuota");
  const salidaIrpf = formulario.querySelector("#resultado-irpf");
  const salidaNeto = formulario.querySelector("#resultado-neto");
  // Si falta algún elemento, el script no sigue
  if (
    !campoIngresos ||
    !salidaCuota ||
    !salidaIrpf ||
    !salidaNeto
  ) {
    return;
  }

  // Devuelve la cuota según el tramo de ingresos
  const calcularCuota = (ingresos) => {
    // Menos de 900 €: cuota de 230 €
    if (ingresos < 900) {
      return 230;
    }
    // De 900 € a menos de 1700 €: cuota de 294 €
    if (ingresos < 1700) {
      return 294;
    }
    // De 1700 € a menos de 3200 €: cuota de 370 €
    if (ingresos < 3200) {
      return 370;
    }
    // Desde 3200 €: cuota de 440 €
    return 440;
  };

  // Calcula los importes y los escribe en la página
  const actualizarResultados = () => {
    // Si el campo está vacío, usa 0
    const ingresos = Number(campoIngresos.value) || 0;
    const cuota = calcularCuota(ingresos);
    // IRPF: 15 % de los ingresos menos la cuota, nunca menos de 0
    const irpf = Math.round(Math.max(0, ingresos - cuota) * 0.15);
    // Neto: lo que queda al restar la cuota y el IRPF
    const neto = ingresos - cuota - irpf;
    // Escribe los tres resultados en la página
    salidaCuota.textContent = "− " + cuota + " €";
    salidaIrpf.textContent = "− " + irpf + " €";
    salidaNeto.textContent = neto + " €";
  };

  // Recalcula al escribir
  campoIngresos.addEventListener("input", actualizarResultados);

  // Al pulsar Enter, recalcula sin recargar la página
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    actualizarResultados();
  });

  // Primer cálculo al cargar la página
  actualizarResultados();
})();
