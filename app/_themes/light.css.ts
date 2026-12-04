import { assignVars, globalStyle } from "@vanilla-extract/css"

import { contract } from "./contract.css"

globalStyle(":root", {
  colorScheme: "light",
  vars: assignVars(contract, {
    color: {
      background: "#eef1f2",
      foreground: "#17232b",
      surface: "#f8fafb",
      border: "#6a7c86",
      accent: "#006b87",
      onAccent: "#f8fafb",
      grid: "#d9e0e3",
    },
  }),
})
