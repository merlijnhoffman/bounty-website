import localFont from "next/font/local";

// Same typeface the app uses for brand titles (Chakra Petch Bold Italic, OFL licensed).
export const displayFont = localFont({
  src: "../app/fonts/ChakraPetch-BoldItalic.ttf",
  weight: "700",
  style: "italic",
  display: "swap",
  variable: "--font-display",
});
