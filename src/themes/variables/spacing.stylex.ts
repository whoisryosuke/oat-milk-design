import { defineVars } from "@stylexjs/stylex";
import { CSSProperties } from "react";

// export const spacing = stylex.defineVars({
//   none: "0px",
//   xsmall: "4px",
//   small: "8px",
//   medium: "12px",
//   large: "20px",
//   xlarge: "32px",
//   xxlarge: "48px",
//   xxxlarge: "96px",
// });

// We keep a reflection around since keyof space below is a CSS var (not ramped integer)
export type SpaceRamp = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;
export type SpaceProp = SpaceRamp | CSSProperties["margin"];

export const space = defineVars({
  "--oat-space-0": "0px",
  "--oat-space-1": "2px",
  "--oat-space-2": "4px",
  "--oat-space-3": "8px",
  "--oat-space-4": "16px",
  "--oat-space-5": "24px",
  "--oat-space-6": "32px",
  "--oat-space-7": "48px",
  "--oat-space-8": "64px",
  "--oat-space-9": "96px",
  "--oat-space-10": "128px",
  "--oat-space-11": "192px",
  "--oat-space-12": "256px",
  "--oat-space-13": "512px",
});

export const columns = defineVars({
  0: "256px",
  1: "288px",
  2: "320px",
  3: "384px",
  4: "448px",
  5: "512px",
  6: "576px",
  7: "672px",
  8: "768px",
  9: "896px",
  10: "1024px",
  11: "1152px",
  12: "1280px",
});

export const radius = defineVars({
  0: "6px",
  1: "12px",
  2: "16px",
  3: "18px",
  4: "21px",
  5: "50px",
  default: "40px",
  round: "99em",
});
