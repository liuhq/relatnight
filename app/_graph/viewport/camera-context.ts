import { createContext } from "react"

export const CameraContext = createContext<Camera>({ offset: { x: 0, y: 0 }, zoom: 10 })
