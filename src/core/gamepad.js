/**
 * Optional Gamepad API input for TurntableViewer.
 * Horizontal stick movement rotates the spritesheet.
 */
export class GamepadController {
  constructor(viewer, options = {}) {
    this.viewer = viewer;
    this.axis = Number.isInteger(options.axis) ? options.axis : 0;
    this.deadzone = Number.isFinite(options.deadzone)
      ? Math.min(0.95, Math.max(0, options.deadzone))
      : 0.18;
    this.speed = Number.isFinite(options.speed) && options.speed > 0
      ? options.speed
      : 8;

    this.framePosition = viewer.currentFrame;
    this.lastTime = 0;
    this.rafId = null;
    this.destroyed = false;

    this.handleConnected = () => this.start();
    this.handleDisconnected = () => {
      if (!this.hasConnectedGamepad()) this.stop();
    };

    window.addEventListener("gamepadconnected", this.handleConnected);
    window.addEventListener("gamepaddisconnected", this.handleDisconnected);

    if (this.hasConnectedGamepad()) this.start();
  }

  hasConnectedGamepad() {
    return typeof navigator.getGamepads === "function" &&
      Array.from(navigator.getGamepads()).some((pad) => pad && pad.connected);
  }

  start() {
    if (this.destroyed || this.rafId !== null ||
        typeof navigator.getGamepads !== "function") return;

    this.lastTime = 0;
    this.rafId = requestAnimationFrame((time) => this.update(time));
  }

  stop() {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    this.lastTime = 0;
  }

  update(time) {
    this.rafId = null;
    if (this.destroyed) return;

    const pads = navigator.getGamepads?.() || [];
    const pad = Array.from(pads).find((item) => item && item.connected);

    if (!pad) {
      this.stop();
      return;
    }

    const rawAxis = pad.axes[this.axis] || 0;
    const magnitude = Math.abs(rawAxis);
    const elapsed = this.lastTime ? Math.min((time - this.lastTime) / 1000, 0.05) : 0;
    this.lastTime = time;

    if (magnitude > this.deadzone) {
      const direction = Math.sign(rawAxis);
      const strength = (magnitude - this.deadzone) / (1 - this.deadzone);
      this.framePosition += direction * strength * this.speed * elapsed;
      this.viewer.renderFrame(this.framePosition);
    } else {
      this.framePosition = this.viewer.currentFrame;
    }

    this.rafId = requestAnimationFrame((nextTime) => this.update(nextTime));
  }

  destroy() {
    this.destroyed = true;
    this.stop();
    window.removeEventListener("gamepadconnected", this.handleConnected);
    window.removeEventListener("gamepaddisconnected", this.handleDisconnected);
  }
}
