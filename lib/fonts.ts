import { Bricolage_Grotesque, Instrument_Serif } from "next/font/google";

// Big friendly display font for headlines
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

// One serif italic word per heading, for personality
export const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
