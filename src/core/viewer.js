import { Spritesheet } from "./spritesheet.js";
import { GamepadController } from "./gamepad.js";

const mod = (value, divisor) => ((value % divisor) + divisor) % divisor;

export class TurntableViewer {
  constructor(options = {}) {
    const {
      container,
      image,
      frames = 15,
      sprite = {},
      controls = {},
      sensitivity = 12,
      invert = false,
      initialFrame = 0
    } = options;

    this.element = typeof container === "string"
      ? document.querySelector(container)
      : container;

    if (!this.element) {
      throw new Error("[TurntableViewer] Container element was not found.");
    }
    if (!Number.isFinite(sensitivity) || sensitivity <= 0) {
      throw new Error("[TurntableViewer] sensitivity must be greater than zero.");
    }

    this.controls = {
      mouse: controls.mouse !== false,
      touch: controls.touch !== false,
      keyboard: controls.keyboard !== false,
      gamepad: controls.gamepad !== false
    };
    this.gamepadOptions = {
      axis: controls.gamepadAxis ?? 0,
      deadzone: controls.gamepadDeadzone ?? 0.18,
      speed: controls.gamepadSpeed ?? 8
    };
    this.sensitivity = sensitivity;
    this.invert = invert;
    this.currentFrame = 0;
    this.dragging = false;
    this.listeners = [];
    this.gamepadController = null;

    this.element.classList.add("turntable-viewer");
    this.element.setAttribute("role", "img");
    this.element.setAttribute("aria-label", "Interactive 360 degree image viewer");
    if (!this.element.hasAttribute("tabindex")) this.element.tabIndex = 0;

    this.spritesheet = new Spritesheet({
      image,
      frames,
      mode: sprite.mode || "auto",
      frameWidth: sprite.frameWidth,
      frameHeight: sprite.frameHeight,
      spacing: sprite.spacing ?? 0
    });

    this.ready = this.spritesheet.load().then(() => {
      this.renderFrame(initialFrame);
      this.bindEvents();

      if (this.controls.gamepad) {
        this.gamepadController = new GamepadController(this, this.gamepadOptions);
      }

      return this;
    });

    this.element.classList.add("turntable-viewer-loading");
  }

  on(target, event, handler, options) {
    target.addEventListener(event, handler, options);
    this.listeners.push([target, event, handler, options]);
  }

  renderFrame(frame) {
    const sheet = this.spritesheet;
    this.currentFrame = mod(Math.round(frame), sheet.frames);

    const scaleX = this.element.clientWidth / sheet.frameWidth;
    const scaleY = this.element.clientHeight / sheet.frameHeight;

    this.element.style.backgroundImage = `url("${sheet.source}")`;
    this.element.style.backgroundRepeat = "no-repeat";
    this.element.style.backgroundSize =
      `${sheet.image.naturalWidth * scaleX}px ${sheet.image.naturalHeight * scaleY}px`;
    this.element.style.backgroundPosition =
      `${sheet.getFramePosition(this.currentFrame, scaleX)}px 0px`;

    this.element.setAttribute(
      "aria-label",
      `Interactive image viewer, frame ${this.currentFrame + 1} of ${sheet.frames}`
    );
    this.element.classList.remove("turntable-viewer-loading");
  }

  bindEvents() {
    const pointerDown = (event) => {
      if (event.pointerType === "touch" && !this.controls.touch) return;
      if (event.pointerType !== "touch" && !this.controls.mouse) return;

      this.dragging = true;
      this.startX = event.clientX;
      this.startFrame = this.currentFrame;
      this.element.classList.add("is-dragging");
      this.element.setPointerCapture?.(event.pointerId);
    };

    const pointerMove = (event) => {
      if (!this.dragging) return;
      let movement = (event.clientX - this.startX) / this.sensitivity;
      if (this.invert) movement *= -1;
      this.renderFrame(this.startFrame + movement);
    };

    const pointerUp = () => {
      this.dragging = false;
      this.element.classList.remove("is-dragging");
    };

    this.on(this.element, "pointerdown", pointerDown);
    this.on(this.element, "pointermove", pointerMove);
    this.on(this.element, "pointerup", pointerUp);
    this.on(this.element, "pointercancel", pointerUp);
    this.on(this.element, "lostpointercapture", pointerUp);

    if (this.controls.keyboard) {
      this.on(this.element, "keydown", (event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          this.renderFrame(this.currentFrame - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          this.renderFrame(this.currentFrame + 1);
        }
      });
    }
  }

  setFrame(frame) {
    if (!Number.isFinite(frame)) {
      throw new TypeError("[TurntableViewer] setFrame expects a number.");
    }
    this.renderFrame(frame);
  }

  next() {
    this.renderFrame(this.currentFrame + 1);
  }

  previous() {
    this.renderFrame(this.currentFrame - 1);
  }

  destroy() {
    this.gamepadController?.destroy();
    this.gamepadController = null;

    this.listeners.forEach(([target, event, handler, options]) => {
      target.removeEventListener(event, handler, options);
    });
    this.listeners = [];
    this.dragging = false;
    this.element.classList.remove(
      "turntable-viewer",
      "turntable-viewer-loading",
      "is-dragging"
    );
    this.element.style.backgroundImage = "";
    this.element.style.backgroundPosition = "";
    this.element.style.backgroundSize = "";
    this.element.removeAttribute("role");
    this.element.removeAttribute("aria-label");
  }
}
