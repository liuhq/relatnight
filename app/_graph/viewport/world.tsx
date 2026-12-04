import { useContext } from "react"

import { CameraContext } from "./camera-context"

import styles from "./viewport.css"

interface GraphWorldProps extends React.ComponentProps<"div"> {}

export default function GraphWorld({ children }: GraphWorldProps) {
  const camera = useContext(CameraContext)

  return (
    <div
      className={styles.world}
      style={{
        transform: `translate(${camera.offset.x}px, ${camera.offset.y}px) scale(${camera.zoom * 0.1})`,
      }}
    >
      {children}
    </div>
  )
}
