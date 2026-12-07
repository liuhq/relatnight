import { useCamera } from "./camera-context"

import styles from "./viewport.css"

interface GraphWorldProps extends React.ComponentProps<"div"> {}

export default function GraphWorld({ children }: GraphWorldProps) {
  const camera = useCamera()

  return (
    <div
      className={styles.world}
      style={{
        transform: `translate(${camera.offsetX}px, ${camera.offsetY}px) scale(${camera.scale})`,
      }}
    >
      {children}
    </div>
  )
}
