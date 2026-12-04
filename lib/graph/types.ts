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

interface Camera {
  offset: Position
  // TODO: Encapsulate the conversion from integer zoom steps to a scale factor.
  // Each step is 0.1, so use zoom * 0.1 (10 represents 1x).
  zoom: number
}
