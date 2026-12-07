import { useState } from "react"

import tokens from "~/app/_themes/tokens"
import { Camera } from "~/lib/graph/camera"

import { usePointerDrag } from "../use-pointer-drag"
import { CameraContext } from "./camera-context"
import GraphWorld from "./world"

import styles from "./viewport.css"

interface GraphViewportProps extends React.ComponentProps<"div"> {}

export default function GraphViewport({ children }: GraphViewportProps) {
  const [camera, setCamera] = useState<Camera>(() => new Camera())
  const gridSize = tokens.graph.grid.cellSize * camera.scale

  const pointerDragHandlers = usePointerDrag({
    canStart: ({ target }) =>
      target instanceof Element && target.closest("[data-graph-node]") === null,
    onDrag: (delta) => setCamera((prev) => prev.pan(delta.x, delta.y)),
  })

  return (
    <div
      className={styles.viewport}
      style={{
        backgroundSize: `${gridSize}px ${gridSize}px`,
      }}

      {...pointerDragHandlers}

      onWheel={(evt) => {
        if (evt.deltaY === 0) {
          return
        }

        if (evt.deltaY > 0) {
          setCamera((prev) => prev.zoomBy(-1))
        } else {
          setCamera((prev) => prev.zoomBy(1))
        }
      }}

      onContextMenu={(evt) => {
        evt.preventDefault()
        // TODO: add custom menu
      }}
    >
      <CameraContext value={camera}>
        <GraphWorld>{children}</GraphWorld>
      </CameraContext>
    </div>
  )
}
