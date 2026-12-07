"use client"

import { useState } from "react"

import GraphEdge from "./edge"
import GraphNode from "./node"
import GraphViewport from "./viewport"

type GraphViewProps = {}

export default function GraphView({ ...props }: GraphViewProps) {
  const [nodeAPosition, setNodeAPosition] = useState<Vec2>({ x: 0, y: 0 })
  const [nodeBPosition, setNodeBPosition] = useState<Vec2>({ x: 200, y: 0 })

  return (
    <GraphViewport>
      <GraphNode position={nodeAPosition} onPositionChange={setNodeAPosition} />
      <GraphNode position={nodeBPosition} onPositionChange={setNodeBPosition} />
      <GraphEdge source={nodeAPosition} target={nodeBPosition} />
    </GraphViewport>
  )
}
