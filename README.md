# Tax Without Drama

Web de una gestoría online para autónomos y pequeños negocios. HTML, CSS y JavaScript sin librerías.

## Estructura

```
index.html y el resto de páginas .html en la raíz
css/      base.css (común), portada.css, servicios.css, contenidos.css
js/       menu.js, calculadora.js, contacto.js
assets/   img/ e icons/
```

## Páginas y navegación

La cabecera y el pie son iguales en todas las páginas.

```mermaid
flowchart TD
  inicio[Inicio] --> servicios[Servicios]
  inicio --> autonomo[Ser autónomo]
  inicio --> ayudamos[Cómo ayudamos]
  inicio --> precios[Precios]
  inicio --> acceder[Acceder]
  inicio --> contacto[Contacto]

  servicios --> s1[Alta de autónomo]
  servicios --> s2[Impuestos trimestrales]
  servicios --> s3[Facturación y gastos]
  servicios --> s4[Asesoría]

  ayudamos --> p1[Creativos]
  ayudamos --> p2[Digitales]
  ayudamos --> p3[Servicios]
  ayudamos --> p4[Comercio]

  inicio --> negocios[Pequeños negocios]
```

En el pie, las columnas Aprende y Legal son solo texto, sin enlaces.

## Interacciones

| Interacción | Página | Cómo funciona |
| --- | --- | --- |
| Menú hamburguesa | Todas | `js/menu.js`. En móvil el botón abre y cierra el menú y cambia `aria-expanded`. Escape lo cierra. |
| Calculadora de neto | `ser-autonomo.html` | `js/calculadora.js`. Al escribir los ingresos calcula la cuota, el IRPF y el neto. |
| Validación del formulario | `contacto.html` | `js/contacto.js`. Marca los campos vacíos o mal escritos y, si todo está bien, muestra el aviso de mensaje recibido. |

Las preguntas frecuentes usan `<details>`, sin JavaScript. Sin JavaScript el menú se ve abierto y el formulario usa la validación del navegador.

## Responsive

Escritorio y móvil, con un corte en 720 px.

## Colores y tipografías

Los colores están en variables en `:root` de `css/base.css`: papel `#f2f0e9`, tinta `#151515` y vino `#741f32`.

Tipografías de Google Fonts: Space Grotesk (títulos), DM Sans (texto) y Space Mono (detalles).
