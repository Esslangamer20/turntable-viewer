<!-- Turntable Viewer — project documentation -->

<div align="center">
  <h1>◈ Turntable Viewer</h1>
  <p><strong>Every angle. One smooth interaction.</strong></p>
  <p>
    A lightweight JavaScript library for interactive 360° image rotation on the web.
    Explore an object from every angle using a spritesheet — no 3D engine required.
  </p>
  <br>
  <img src="https://img.shields.io/badge/Platform-Web-0B84F3?style=flat-square&logo=googlechrome&logoColor=white" alt="Web">
  <img src="https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111111" alt="JavaScript">
  <img src="https://img.shields.io/badge/Rendering-2D%20Spritesheet-7B61FF?style=flat-square" alt="2D Spritesheet">
  <img src="https://img.shields.io/badge/Status-In%20development-00BFFF?style=flat-square" alt="In development">
  <br><br>
  <strong>Drag · Rotate · Discover</strong>
</div>

---

## Acerca del proyecto

**Turntable Viewer** es una biblioteca JavaScript enfocada en mostrar objetos mediante una secuencia de imágenes. A partir de un spritesheet con diferentes perspectivas, permite que el visitante rote visualmente el objeto arrastrando sobre el visor.

Está pensado para integrarse en páginas web, demostraciones de productos, portafolios y proyectos interactivos que necesiten una vista giratoria sin recurrir a modelos 3D en tiempo real.

## Objetivo

Crear un visor que sea:

- **Ligero:** sin depender de motores 3D como Three.js o WebGL.
- **Fácil de integrar:** pensado para funcionar dentro de páginas existentes.
- **Interactivo:** compatible con arrastre mediante mouse, puntero y pantalla táctil.
- **Modular:** con responsabilidades separadas entre el núcleo, el manejo de imágenes y los estilos.
- **Configurable:** con opciones para controlar los fotogramas y la sensibilidad de giro.

> Estas son las metas del proyecto. La implementación se encuentra en desarrollo y las funciones se habilitarán progresivamente.

## Cómo funciona

El spritesheet contiene varios fotogramas del mismo objeto, cada uno visto desde un ángulo distinto. El visor calcula qué fotograma mostrar según el movimiento horizontal del usuario.

<div align="center">
  <strong>Spritesheet → Fotogramas → Entrada del usuario → Cálculo del ángulo → Vista actualizada</strong>
</div>

No se reconstruye un modelo 3D: el efecto de rotación se consigue cambiando entre imágenes.

## Tecnologías

- **JavaScript (ES6+):** lógica e interacción del visor.
- **HTML:** estructura de la demostración e integración.
- **CSS:** presentación y adaptación del componente.
- **Spritesheets PNG:** secuencia visual que representa los distintos ángulos.

No se plantea utilizar frameworks ni motores gráficos como requisito para el núcleo de la biblioteca.

## Características previstas

| Característica | Descripción |
|:--|:--|
| Rotación 360° | Recorrido por los fotogramas mediante arrastre horizontal. |
| Entrada táctil | Interacción en pantallas táctiles. |
| Entrada con mouse | Control desde computadoras. |
| Spritesheet | Uso de una imagen con múltiples fotogramas. |
| Configuración | Cantidad de fotogramas, sensibilidad y fotograma inicial. |
| Estilos adaptables | Integración visual en distintos tamaños de pantalla. |

## Estructura del proyecto

La organización separa el funcionamiento principal del procesamiento de imágenes y los estilos.

```text
turntable-viewer/
├── src/
│   ├── core/
│   │   ├── viewer.js
│   │   └── spritesheet.js
│   ├── styles/
│   │   └── viewer.css
│   └── index.js
├── demo/
│   ├── index.html
│   └── assets/
└── README.md
```

## Uso previsto

La interfaz pública todavía está en diseño. Esta es una referencia de cómo podría inicializarse el visor; **no representa una API publicada ni una versión funcional garantizada**.

```javascript
const viewer = new TurntableViewer({
  container: "#product-viewer",
  image: "assets/product-spritesheet.png",
  frames: 15,
  sensitivity: 1,
  initialFrame: 0
});
```

| Opción | Función | Valor previsto |
|:--|:--|:--:|
| `container` | Elemento donde se mostrará el visor | Obligatorio |
| `image` | Ruta del spritesheet | Obligatorio |
| `frames` | Cantidad de fotogramas | `15` |
| `sensitivity` | Sensibilidad del arrastre | `1` |
| `initialFrame` | Fotograma inicial | `0` |

Los nombres y valores podrán cambiar durante el desarrollo.

## Estado del desarrollo

<em>Versión inicial — planificación y base del proyecto.</em>

El repositorio contiene la documentación y la arquitectura prevista. El núcleo del visor, la interacción y la demostración todavía están pendientes.

## Hoja de ruta

- [ ] Implementar el administrador de spritesheets.
- [ ] Crear el núcleo de Turntable Viewer.
- [ ] Añadir interacción con mouse, puntero y táctil.
- [ ] Definir estilos adaptables.
- [ ] Estabilizar la API pública.
- [ ] Crear una demostración interactiva.
- [ ] Preparar la primera versión estable.

## Créditos

Proyecto creado y desarrollado por **[Esslangamer20](https://github.com/Esslangamer20)**.

---

<div align="center">
  <strong>◈ TURNTABLE VIEWER</strong>
  <p><sub>Every angle has a story.</sub></p>
</div>
