# Bases de datos para videojuegos

https://andresfelipeoq.github.io/Bases-de-datos-para-videojuegos/

Sitio web dinámico y responsive con los cinco módulos de Bases de datos para videojuegos, ejemplos interactivos y una tabla de jugadores que responde a sentencias SQL simuladas.

Autor: Ingeniero de Software Andres Felipe Osorio Quintero
Canal: https://www.youtube.com/@TecnicosUdeCaldas

## Tecnologías

La página fue creada con HTML5, CSS3 y JavaScript puro, sin frameworks. Solo se carga la tipografía desde Google Fonts.

## Estructura

```
index.html   Estructura de la página
styles.css   Estilos y diseño responsive
script.js    Contenido, lógica e interactividad
README.md    Documentación
```

## HTML

- Etiquetas semánticas: `header`, `nav`, `main`, `section`, `article`, `footer`.
- Etiquetas principales: `h1`, `h2`, `h3`, `p`, `a`, `button`, `table`, `thead`, `tbody`, `tr`, `th`, `td`, `input` y `script`.
- Metaetiquetas `charset`, `viewport` y `description`.
- Atributos de accesibilidad: `aria-expanded`, `aria-controls`, `aria-live`.

## CSS

- Variables personalizadas en `:root` (`--blue`, `--pink`, `--ink`, `--radius`).
- Selectores de clase, de elemento, de atributo (`[aria-expanded=true]`), pseudoclases (`:hover`, `:active`, `:focus-visible`, `:nth-child`) y pseudoelementos (`::after`).
- CSS Grid con `repeat(auto-fit, minmax())` y Flexbox.
- Animaciones con `@keyframes`: texto con degradado animado, esferas flotantes, cursor parpadeante, filas que entran y se resaltan, tarjetas que suben al abrir cada módulo.
- Paneles desplegables con `grid-template-rows` de `0fr` a `1fr`.
- Degradados con `linear-gradient`, `background-clip: text`, media queries `max-width` y `prefers-reduced-motion`, y función `clamp()`.

## JavaScript

- Datos en arreglos y objetos (`MODULOS`, `DEMOS`) y construcción del DOM con `document.createElement`.
- Variables `const` y `let`, funciones flecha, desestructuración, operador `??`, `forEach`, `filter`, `sort`, `pop`.
- Eventos: `onclick`, `onchange`.
- Manipulación del DOM: `classList.toggle`, `setAttribute`, `textContent`, `appendChild`, `querySelectorAll`.
- Almacenamiento local con `localStorage`, `JSON.stringify` y `JSON.parse`, dentro de `try` y `catch`.
- Efecto de escritura con `setInterval` y simulación de operaciones INSERT, UPDATE, SELECT y DELETE sobre un arreglo de objetos.

## Contenido

Módulo 1: conceptos de bases de datos y modelado. Módulo 2: datos a almacenar, tablas y relaciones, normalización. Módulo 3: selección del gestor, creación de tablas e integración con el código. Módulo 4: progreso y estadísticas, guardado y carga, personalización. Módulo 5: proyecto final.
