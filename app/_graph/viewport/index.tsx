import { useState } from "react"

import tokens from "~/app/_themes/tokens"

import { usePointerDrag } from "../use-pointer-drag"
import { CameraContext } from "./camera-context"
import GraphWorld from "./world"

import styles from "./viewport.css"

interface GraphViewportProps extends React.ComponentProps<"div"> {}

export default function GraphViewport({ children }: GraphViewportProps) {
  const [camera, setCamera] = useState<Camera>({ offset: { x: 0, y: 0 }, zoom: 10 })
  const gridSize = tokens.graph.grid.cellSize * camera.zoom * 0.1

  const pointerDragHandlers = usePointerDrag({
    canStart: ({ target }) =>
      target instanceof Element && target.closest("[data-graph-node]") === null,
    onDrag: (delta) =>
      setCamera((prev) => ({
        ...prev,
        offset: {
          x: prev.offset.x + delta.x,
          y: prev.offset.y + delta.y,
        },
      })),
  })

  return (
    <div
      className={styles.viewport}
      style={{
        backgroundSize: `${gridSize}px ${gridSize}px`,
      }}

      {...pointerDragHandlers}

      onWheel={(evt) => {
        if (evt.deltaY > 0) {
          setCamera((prev) => ({
            ...prev,
            zoom: Math.max(5, prev.zoom - 1),
          }))
        } else {
          setCamera((prev) => ({
            ...prev,
            zoom: Math.min(40, prev.zoom + 1),
          }))
        }
        console.log(evt.deltaY, camera.zoom)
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
