import { style } from "@vanilla-extract/css"

import { theme } from "~/app/_themes"

const footer = style({
  flexShrink: 0,
  height: 24,
  backgroundColor: theme.color.foreground,
})

const styles = { footer }

export default styles
