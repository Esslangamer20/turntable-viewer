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

El spritesheet contiene varios fotogramas del mismo objeto, cada uno visto desde un ángulo distinto. En la primera versión, los fotogramas se organizan en **una sola tira horizontal**, de izquierda a derecha.

El visor calcula qué fotograma mostrar según el movimiento horizontal del usuario. No se reconstruye un modelo 3D: el efecto de rotación se consigue cambiando entre imágenes.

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
| Teclado | Flechas izquierda y derecha para cambiar de fotograma. |
| Spritesheet horizontal | Uso de una imagen con múltiples fotogramas en una fila. |
| Detección automática | Cálculo del tamaño de cada fotograma a partir de la imagen y su cantidad. |
| Configuración manual | Posibilidad de indicar ancho, alto y separación entre fotogramas. |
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

La primera API funcional ya está disponible directamente desde los módulos ES. Los ejemplos siguientes muestran cómo configurar el visor en esta etapa inicial; la API puede evolucionar antes de una versión estable.

### Detección automática

El visor calculará el ancho de cada fotograma usando el ancho total de la imagen y la cantidad de fotogramas. La altura del fotograma corresponderá a la altura de la imagen.

```javascript
const viewer = new TurntableViewer({
  container: "#product-viewer",
  image: "assets/product-spritesheet.png",
  frames: 15,

  sprite: {
    mode: "auto"
  },

  controls: {
    mouse: true,
    touch: true,
    keyboard: true
  }
});
```

### Configuración manual

También será posible especificar las dimensiones de cada fotograma y la separación entre ellos.

```javascript
const viewer = new TurntableViewer({
  container: "#product-viewer",
  image: "assets/product-spritesheet.png",
  frames: 15,

  sprite: {
    mode: "manual",
    frameWidth: 512,
    frameHeight: 512,
    spacing: 0
  },

  controls: {
    mouse: true,
    touch: true,
    keyboard: true
  }
});
```

| Opción | Función |
|:--|:--|
| `container` | Elemento donde se mostrará el visor. |
| `image` | Ruta del spritesheet horizontal. |
| `frames` | Cantidad de fotogramas. |
| `sprite.mode` | Modo de cálculo: `auto` o `manual`. |
| `sprite.frameWidth` | Ancho de cada fotograma en modo manual. |
| `sprite.frameHeight` | Alto de cada fotograma en modo manual. |
| `sprite.spacing` | Separación entre fotogramas en modo manual. |
| `controls.mouse` | Activa o desactiva el control con mouse. |
| `controls.touch` | Activa o desactiva el control táctil. |
| `controls.keyboard` | Activa o desactiva las flechas del teclado. |

La API todavía puede evolucionar durante el desarrollo. El visor expone también los métodos `setFrame(frame)`, `next()`, `previous()` y `destroy()`.

## Estado del desarrollo

<em>Versión 0.1.0 — primera implementación funcional.</em>

La primera base funcional ya está implementada: carga y cálculo de spritesheets horizontales, visor interactivo, controles de puntero y teclado, estilos y una demo de navegador. La demo necesita que se añada un archivo `demo/assets/turntable.png` con 15 fotogramas.

## Hoja de ruta

- [x] Implementar el administrador de spritesheets horizontales.
- [x] Añadir cálculo automático y configuración manual de fotogramas.
- [x] Crear el núcleo de Turntable Viewer.
- [x] Añadir interacción con mouse, puntero y táctil.
- [x] Añadir controles de teclado.
- [x] Definir estilos base.
- [ ] Estabilizar la API pública.
- [x] Crear una demostración interactiva (requiere añadir el spritesheet de prueba).
- [ ] Preparar la primera versión estable.

## Créditos

Proyecto creado y desarrollado por **[Esslangamer20](https://github.com/Esslangamer20)**.

---

<div align="center">
  <strong>◈ TURNTABLE VIEWER</strong>
  <p><sub>Every angle has a story.</sub></p>
</div>
