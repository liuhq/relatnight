import { createThemeContract } from "@vanilla-extract/css"

export const contract = createThemeContract({
  color: {
    background: null,
    foreground: null,
    surface: null,
    border: null,
    accent: null,
    onAccent: null,
    grid: null,
  },
})
