import { createContext, useContext } from "react"

import type { Camera } from "~/lib/graph/camera"

export const CameraContext = createContext<Camera | null>(null)

export function useCamera() {
  const camera = useContext(CameraContext)

  if (camera === null) {
    throw new Error("useCamera must be used within a Viewport")
  }

  return camera
}
