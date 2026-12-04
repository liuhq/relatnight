import { globalStyle } from "@vanilla-extract/css"

import { theme } from "./_themes"
import tokens from "./_themes/tokens"

globalStyle("html", {
  height: "100%",
})

globalStyle("html, body", {
  width: "100dvw",
  overflow: "hidden",
})

globalStyle("body", {
  height: "100%",
  display: "flex",
  flexDirection: "column",
  color: theme.color.foreground,
  background: theme.color.background,
  fontFamily: "system-ui, sans-serif",
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
})

globalStyle("body > main", {
  flex: 1,
  minHeight: 0,
})

globalStyle("*", {
  boxSizing: "border-box",
  padding: 0,
  margin: 0,
})

globalStyle("a", {
  color: "inherit",
  textDecoration: "none",
})

globalStyle("::selection", {
  backgroundColor: theme.color.accent,
  color: theme.color.onAccent,
})

globalStyle(":focus-visible", {
  outline: `${tokens.focus.outlineWidth}px solid ${theme.color.accent}`,
  outlineOffset: tokens.focus.outlineOffset,
})
