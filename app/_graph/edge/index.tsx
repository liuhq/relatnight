import tokens from "~/app/_themes/tokens"

import styles from "./edge.css"

type GraphEdgeProps = {
  source: Position
  target: Position
}

const nodeCenter = tokens.graph.node.size / 2

export default function GraphEdge({ source, target }: GraphEdgeProps) {
  return (
    <svg width={1} height={1} className={styles.edge}>
      <line
        x1={source.x + nodeCenter}
        y1={source.y + nodeCenter}
        x2={target.x + nodeCenter}
        y2={target.y + nodeCenter}
      />
    </svg>
  )
}
