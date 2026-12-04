import { useContext } from "react"

import { usePointerDrag } from "../use-pointer-drag"
import { CameraContext } from "../viewport/camera-context"

import styles from "./node.css"

type GraphNodeProps = {
  position: Position
  onPositionChange: React.Dispatch<React.SetStateAction<Position>>
}

export default function GraphNode({ position, onPositionChange }: GraphNodeProps) {
  const camera = useContext(CameraContext)

  const pointerDragHandlers = usePointerDrag({
    onDrag: (delta) =>
      onPositionChange((prev) => ({
        x: prev.x + delta.x / (camera.zoom * 0.1),
        y: prev.y + delta.y / (camera.zoom * 0.1),
      })),
  })

  return (
    <div
      data-graph-node
      style={{
        top: position.y,
        left: position.x,
      }}
      className={styles.node}
      {...pointerDragHandlers}
    />
  )
}
