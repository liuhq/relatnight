import { usePointerDrag } from "../use-pointer-drag"
import { useCamera } from "../viewport/camera-context"

import styles from "./node.css"

type GraphNodeProps = {
  position: Position
  onPositionChange: React.Dispatch<React.SetStateAction<Position>>
}

export default function GraphNode({ position, onPositionChange }: GraphNodeProps) {
  const camera = useCamera()

  const pointerDragHandlers = usePointerDrag({
    onDrag: (delta) =>
      onPositionChange((prev) => ({
        x: prev.x + delta.x / camera.scale,
        y: prev.y + delta.y / camera.scale,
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
