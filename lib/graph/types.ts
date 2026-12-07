interface Position {
  x: number
  y: number
}

interface GraphNode {
  id: string
  characterId: string
  position: Position
}

interface GraphEdge {
  id: string
  source: string
  target: string
}
