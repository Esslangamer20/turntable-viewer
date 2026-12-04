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

Crear un visor ligero, modular, configurable y compatible con mouse, pantalla táctil, teclado y mandos de juego.

## Cómo funciona

El spritesheet contiene varios fotogramas del mismo objeto, cada uno visto desde un ángulo distinto. En esta primera versión, los fotogramas se organizan en una sola tira horizontal. El visor cambia de fotograma según la entrada del usuario; no reconstruye un modelo 3D.

## Tecnologías

- JavaScript (ES6+), HTML y CSS.
- Spritesheets PNG horizontales.
- Gamepad API del navegador para mandos compatibles.

No se requieren frameworks, motores 3D ni WebGL para el núcleo.

## Características

| Característica | Estado |
|:--|:--|
| Rotación mediante mouse y puntero | Implementado |
| Entrada táctil | Implementado |
| Flechas del teclado | Implementado |
| Stick horizontal de mandos compatibles | Implementado |
| Detección automática de fotogramas | Implementado |
| Configuración manual de spritesheet | Implementado |
| API modular | En desarrollo |

## Estructura del proyecto

```text
turntable-viewer/
├── src/
│   ├── core/
│   │   ├── viewer.js
│   │   ├── spritesheet.js
│   │   └── gamepad.js
│   ├── styles/
│   │   └── viewer.css
│   └── index.js
├── demo/
│   └── index.html
└── README.md
```

## Uso

```javascript
import { TurntableViewer } from "./src/index.js";

const viewer = new TurntableViewer({
  container: "#product-viewer",
  image: "assets/product-spritesheet.png",
  frames: 15,
  sprite: { mode: "auto" },
  controls: {
    mouse: true,
    touch: true,
    keyboard: true,
    gamepad: true
  }
});
```

### Opciones de controles

| Opción | Predeterminado | Función |
|:--|:--:|:--|
| `controls.mouse` | `true` | Arrastre con mouse |
| `controls.touch` | `true` | Arrastre táctil |
| `controls.keyboard` | `true` | Flechas izquierda/derecha |
| `controls.gamepad` | `true` | Activa la Gamepad API |
| `controls.gamepadAxis` | `0` | Eje horizontal del stick izquierdo en mandos estándar |
| `controls.gamepadDeadzone` | `0.18` | Zona muerta para evitar movimientos involuntarios |
| `controls.gamepadSpeed` | `8` | Fotogramas por segundo a inclinación máxima |

El stick horizontal gira el objeto en ambas direcciones. La velocidad depende de cuánto se incline el stick. El mando debe estar conectado y reconocido por el navegador; el orden de ejes puede variar entre mandos no estándar.

El visor expone también `setFrame(frame)`, `next()`, `previous()` y `destroy()`. Para desactivar el mando, usa `controls: { gamepad: false }`.

## Estado del desarrollo

**Versión 0.2.0 — compatibilidad inicial con Gamepad API.**

La compatibilidad con mandos es opcional y depende del navegador, el sistema operativo y el modo en que el mando se conecte.

## Créditos

Proyecto creado y desarrollado por **[Esslangamer20](https://github.com/Esslangamer20)**.
