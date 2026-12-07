interface CameraData {
  offset: Position
  zoom: number
}

export class Camera {
  #data: CameraData

  constructor(
    data: CameraData = {
      offset: {
        x: 0,
        y: 0,
      },
      zoom: 10,
    },
  ) {
    this.#data = {
      offset: {
        x: data.offset.x,
        y: data.offset.y,
      },
      zoom: Math.min(40, Math.max(5, data.zoom)),
    }
  }

  get offsetX(): number {
    return this.#data.offset.x
  }

  get offsetY(): number {
    return this.#data.offset.y
  }

  get zoom(): number {
    return this.#data.zoom
  }

  get scale(): number {
    return this.#data.zoom * 0.1
  }

  with(patch: Partial<CameraData>): Camera {
    return new Camera({
      offset: patch.offset ?? this.#data.offset,
      zoom: patch.zoom ?? this.#data.zoom,
    })
  }

  pan(dx: number, dy: number): Camera {
    return this.with({
      offset: {
        x: this.offsetX + dx,
        y: this.offsetY + dy,
      },
    })
  }

  zoomBy(delta: number): Camera {
    return this.with({
      zoom: this.zoom + delta,
    })
  }
}
