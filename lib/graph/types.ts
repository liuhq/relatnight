interface Vec2 {
  x: number
  y: number
}

interface GraphNode {
  id: string
  characterId: string
  position: Vec2
}

interface GraphEdge {
  id: string
  source: string
  target: string
}
