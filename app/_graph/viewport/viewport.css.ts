import { style } from "@vanilla-extract/css"
import { calc } from "@vanilla-extract/css-utils"

import { theme } from "~/app/_themes"
import tokens from "~/app/_themes/tokens"

const halfLineWidth = `${tokens.graph.grid.lineWidth / 2}px`

const guideline = `
  transparent ${calc.subtract("50%", halfLineWidth)},
  ${theme.color.grid} ${calc.subtract("50%", halfLineWidth)} ${calc.add("50%", halfLineWidth)},
  transparent ${calc.add("50%", halfLineWidth)}
`

const viewport = style({
  position: "relative",
  overflow: "hidden",
  height: "100%",
  backgroundColor: theme.color.background,
  backgroundImage: `linear-gradient(to right, ${guideline}),
    linear-gradient(to bottom, ${guideline})`,
  backgroundPosition: "center",
  userSelect: "none",
})

const world = style({
  position: "relative",
  top: "50%",
  left: "50%",
  transformOrigin: "0 0",
})

const styles = {
  viewport,
  world,
}

export default styles
