import { style } from "@vanilla-extract/css"

import { theme } from "~/app/_themes"

const edge = style({
  position: "absolute",
  top: 0,
  left: 0,
  overflow: "visible",
  pointerEvents: "none",
  stroke: theme.color.accent,
})

const styles = {
  edge,
}

export default styles
