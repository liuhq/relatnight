import { useRef } from "react"

type Pointer = { pointerId: number } & Position
type DragEvent = React.PointerEvent<HTMLDivElement>
type Delta = Position

const getDelta = (evt: DragEvent, prev: Pointer): Delta => ({
  x: evt.clientX - prev.x,
  y: evt.clientY - prev.y,
})

interface PointerDragOptions {
  onDrag: (delta: Delta) => void
  canStart?: (event: DragEvent) => boolean
}

export function usePointerDrag({ onDrag, canStart = () => true }: PointerDragOptions) {
  const active = useRef<Pointer | null>(null)

  const endDrag = (evt: DragEvent) => {
    if (active.current?.pointerId === evt.pointerId) {
      active.current = null
    }
  }

  return {
    onPointerDown: (evt: DragEvent) => {
      if (active.current || evt.pointerType !== "mouse" || evt.button !== 0 || !canStart(evt)) {
        return
      }

      const { pointerId, clientX: x, clientY: y } = evt

      evt.currentTarget.setPointerCapture(pointerId)

      active.current = { pointerId, x, y }
    },

    onPointerMove: (evt: DragEvent) => {
      const prev = active.current

      if (!prev || prev.pointerId !== evt.pointerId) {
        return
      }

      const { pointerId, clientX: x, clientY: y } = evt
      active.current = { pointerId, x, y }

      const delta = getDelta(evt, prev)
      onDrag(delta)
    },

    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onLostPointerCapture: endDrag,
  }
}
