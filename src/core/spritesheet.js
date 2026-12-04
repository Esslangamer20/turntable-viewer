export class Spritesheet {
  constructor({ image, frames, mode = "auto", frameWidth, frameHeight, spacing = 0 }) {
    if (!image) throw new Error("[TurntableViewer] An image path is required.");
    if (!Number.isInteger(frames) || frames < 1) {
      throw new Error("[TurntableViewer] frames must be a positive integer.");
    }
    if (!["auto", "manual"].includes(mode)) {
      throw new Error('[TurntableViewer] sprite.mode must be "auto" or "manual".');
    }

    this.source = image;
    this.frames = frames;
    this.mode = mode;
    this.frameWidth = frameWidth;
    this.frameHeight = frameHeight;
    this.spacing = spacing;
    this.image = new Image();
  }

  load() {
    return new Promise((resolve, reject) => {
      this.image.onload = () => {
        try {
          this.calculate();
          resolve(this);
        } catch (error) {
          reject(error);
        }
      };
      this.image.onerror = () => reject(
        new Error(`[TurntableViewer] Could not load image: ${this.source}`)
      );
      this.image.src = this.source;

      if (this.image.complete && this.image.naturalWidth > 0) {
        this.image.onload();
      }
    });
  }

  calculate() {
    const width = this.image.naturalWidth;
    const height = this.image.naturalHeight;

    if (this.mode === "auto") {
      this.frameHeight = height;
      this.frameWidth = (width - (this.frames - 1) * this.spacing) / this.frames;
    }

    if (!Number.isFinite(this.frameWidth) || this.frameWidth <= 0 ||
        !Number.isFinite(this.frameHeight) || this.frameHeight <= 0 ||
        !Number.isFinite(this.spacing) || this.spacing < 0) {
      throw new Error("[TurntableViewer] Invalid spritesheet dimensions or spacing.");
    }

    this.step = this.frameWidth + this.spacing;
    this.totalWidth = this.frames * this.frameWidth + (this.frames - 1) * this.spacing;

    if (this.totalWidth > width + 0.5 || this.frameHeight > height) {
      throw new Error("[TurntableViewer] The configured frames exceed the image dimensions.");
    }

    return {
      frameWidth: this.frameWidth,
      frameHeight: this.frameHeight,
      spacing: this.spacing,
      frames: this.frames
    };
  }

  getFramePosition(index, scaleX) {
    return -(index * this.step * scaleX);
  }
}
