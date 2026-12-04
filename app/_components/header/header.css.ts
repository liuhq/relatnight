import { style } from "@vanilla-extract/css"

import { theme } from "~/app/_themes"

const header = style({
  flexShrink: 0,
  height: 24,
  backgroundColor: theme.color.foreground,
})

const styles = { header }

export default styles
