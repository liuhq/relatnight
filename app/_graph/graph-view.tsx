"use client"

import { useState } from "react"

import GraphEdge from "./edge"
import GraphNode from "./node"
import GraphViewport from "./viewport"

type GraphViewProps = {}

export default function GraphView({ ...props }: GraphViewProps) {
  const [nodeAPosition, setNodeAPosition] = useState<Position>({ x: 0, y: 0 })
  const [nodeBPosition, setNodeBPosition] = useState<Position>({ x: 200, y: 0 })

  return (
    <GraphViewport>
      <GraphNode position={nodeAPosition} onPositionChange={setNodeAPosition} />
      <GraphNode position={nodeBPosition} onPositionChange={setNodeBPosition} />
      <GraphEdge source={nodeAPosition} target={nodeBPosition} />
    </GraphViewport>
  )
}
