<!--
  Turntable Viewer
  A lightweight, spritesheet-based 360° image viewer for the web.
-->

<div align="center">

# ◈ TURNTABLE VIEWER

### Bring every angle into view.

A lightweight, interactive 360° image viewer for the web — powered by image sequences, not a 3D engine.

<br/>

![Status](https://img.shields.io/badge/status-in%20development-00C8F0?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)
![Dependencies](https://img.shields.io/badge/dependencies-none-7B61FF?style=for-the-badge)

<br/>

**Drag. Rotate. Explore.**

</div>

---

## ▌01 — Overview

**Turntable Viewer** is a small JavaScript library for displaying interactive product rotations on websites.

It takes a spritesheet containing multiple views of an object and turns it into a draggable, touch-friendly viewing experience. Users can rotate the object horizontally to explore its different angles.

No WebGL. No Three.js. No heavy rendering engine.

Just images, JavaScript, and interaction.

## ▌02 — Features

| Feature | Description |
|:--|:--|
| **360° interaction** | Rotate through an object's image sequence by dragging. |
| **Touch-friendly** | Designed for touchscreens as well as mouse and pointer input. |
| **Spritesheet-based** | Uses a single image containing the object's frames. |
| **Lightweight** | No external 3D engine or runtime dependency planned. |
| **Configurable** | Frame count, rotation sensitivity, and starting frame. |
| **Web-native** | Built around standard JavaScript, HTML, and CSS. |

> The project is under active development. The feature list describes the intended direction; implementation details may change.

## ▌03 — How it works

A spritesheet is an image that contains a sequence of frames. Each frame shows the same object from a different angle.

Turntable Viewer selects the appropriate frame as the user drags across the viewer.

```text
      SPRITESHEET
           │
           ▼
     Frame sequence
           │
           ▼
    Pointer / touch input
           │
           ▼
     Frame calculation
           │
           ▼
    Updated object angle
```

This creates the impression of a 360° object viewer without rendering a 3D model.

## ▌04 — Getting started

The library is not published as an npm package yet. Once the first usable build is available, the demo and installation instructions will be added here.

For now, you can explore the source code in this repository.

## ▌05 — Planned API

The following is the **proposed API shape**, not a released interface:

```javascript
const viewer = new TurntableViewer({
  container: "#product-viewer",
  image: "assets/product-spritesheet.png",
  frames: 15,
  sensitivity: 1,
  initialFrame: 0
});
```

| Option | Purpose | Planned default |
|:--|:--|:--:|
| `container` | Target element or selector | Required |
| `image` | Spritesheet image path | Required |
| `frames` | Number of frames in the sequence | `15` |
| `sensitivity` | Drag-to-rotation sensitivity | `1` |
| `initialFrame` | Frame displayed at startup | `0` |

The final names, defaults, and methods will be documented after the core implementation is complete.

## ▌06 — Project structure

The source is organized by responsibility so the viewer can stay maintainable as it grows.

```text
turntable-viewer/
│
├── src/
│   ├── core/
│   │   ├── viewer.js
│   │   └── spritesheet.js
│   │
│   ├── styles/
│   │   └── viewer.css
│   │
│   └── index.js
│
├── demo/
│   ├── index.html
│   └── assets/
│
└── README.md
```

## ▌07 — Roadmap

- [ ] Build the spritesheet frame manager
- [ ] Implement the core viewer
- [ ] Add pointer and touch interaction
- [ ] Create responsive default styles
- [ ] Define and document the public API
- [ ] Build an interactive demo
- [ ] Prepare the first stable release

## ▌08 — Project principles

- **Keep it lightweight.** Avoid unnecessary dependencies.
- **Keep it focused.** One job: interactive image rotation.
- **Keep it portable.** Make integration into existing websites straightforward.
- **Keep it understandable.** Separate responsibilities and document the API.

## ▌09 — Author

Created and developed by **[Esslangamer20](https://github.com/Esslangamer20)**.

---

<div align="center">

**TURNTABLE VIEWER**

<sub>Simple rotation. Every angle matters.</sub>

</div>
