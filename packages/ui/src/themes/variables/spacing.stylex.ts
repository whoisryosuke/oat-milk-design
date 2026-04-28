import { defineVars } from "@stylexjs/stylex";
import { CSSProperties } from "react";
import { uiScale } from "./ui-scale.stylex";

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
  "--oat-space-1": `calc(4px * ${uiScale["--ui-scale"]})`,
  "--oat-space-2": `calc(8px * ${uiScale["--ui-scale"]})`,
  "--oat-space-3": `calc(12px * ${uiScale["--ui-scale"]})`,
  "--oat-space-4": `calc(16px * ${uiScale["--ui-scale"]})`,
  "--oat-space-5": `calc(24px * ${uiScale["--ui-scale"]})`,
  "--oat-space-6": `calc(32px * ${uiScale["--ui-scale"]})`,
  "--oat-space-7": `calc(40px * ${uiScale["--ui-scale"]})`,
  "--oat-space-8": `calc(48px * ${uiScale["--ui-scale"]})`,
  "--oat-space-9": `calc(64px * ${uiScale["--ui-scale"]})`,
  "--oat-space-10": `calc(96px * ${uiScale["--ui-scale"]})`,
  "--oat-space-11": `calc(128px * ${uiScale["--ui-scale"]})`,
  "--oat-space-12": `calc(256px * ${uiScale["--ui-scale"]})`,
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
