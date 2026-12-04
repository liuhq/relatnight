import { assignVars, globalStyle } from "@vanilla-extract/css"

import { contract } from "./contract.css"

const vars = assignVars(contract, {
  color: {
    background: "#11171c",
    foreground: "#e8edf0",
    surface: "#202a31",
    border: "#738590",
    accent: "#65d8f2",
    onAccent: "#102129",
    grid: "#242e35",
  },
})

globalStyle(':root[data-theme="dark"]', {
  colorScheme: "dark",
  vars,
})

globalStyle(":root:not([data-theme])", {
  "@media": {
    "(prefers-color-scheme: dark)": {
      colorScheme: "dark",
      vars,
    },
  },
})
