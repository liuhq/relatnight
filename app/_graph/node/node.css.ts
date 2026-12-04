import { style } from "@vanilla-extract/css"

import { theme } from "~/app/_themes"
import tokens from "~/app/_themes/tokens"

const nodeTokens = tokens.graph.node

const node = style({
  position: "absolute",
  zIndex: 1,
  height: nodeTokens.size,
  width: nodeTokens.size,
  border: `${nodeTokens.borderWidth}px solid ${theme.color.border}`,
  backgroundColor: theme.color.surface,
  backgroundImage: `linear-gradient(${theme.color.accent}, ${theme.color.accent})`,
  backgroundPosition: "6px 6px",
  backgroundRepeat: "no-repeat",
  backgroundSize: "12px 3px",
  cursor: "grab",
  ":hover": {
    borderColor: theme.color.accent,
  },
  ":active": {
    cursor: "grabbing",
  },
})

const styles = {
  node,
}

export default styles
