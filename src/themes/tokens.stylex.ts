import * as stylex from "@stylexjs/stylex";

// A constant can be used to avoid repeating the media query
const DARK = "@media (prefers-color-scheme: dark)";

export const colors = stylex.defineVars({
  //   primaryText: { default: "black", [DARK]: "white" },
  //   secondaryText: { default: "#333", [DARK]: "#ccc" },
  //   accent: { default: "blue", [DARK]: "lightblue" },
  //   background: { default: "white", [DARK]: "black" },
  //   lineColor: { default: "gray", [DARK]: "lightgray" },

  // Slate
  "--oat-color-slate-1": {
    default: "rgba(252, 252, 253, 1.00)",
    [DARK]: "rgba(17, 17, 19, 1.00)",
  },
  "--oat-color-slate-2": {
    default: "rgba(249, 249, 251, 1.00)",
    [DARK]: "rgba(24, 25, 27, 1.00)",
  },
  "--oat-color-slate-3": {
    default: "rgba(240, 240, 243, 1.00)",
    [DARK]: "rgba(33, 34, 37, 1.00)",
  },
  "--oat-color-slate-4": {
    default: "rgba(232, 232, 236, 1.00)",
    [DARK]: "rgba(39, 42, 45, 1.00)",
  },
  "--oat-color-slate-5": {
    default: "rgba(224, 225, 230, 1.00)",
    [DARK]: "rgba(46, 49, 53, 1.00)",
  },
  "--oat-color-slate-6": {
    default: "rgba(217, 217, 224, 1.00)",
    [DARK]: "rgba(54, 58, 63, 1.00)",
  },
  "--oat-color-slate-7": {
    default: "rgba(205, 206, 214, 1.00)",
    [DARK]: "rgba(67, 72, 78, 1.00)",
  },
  "--oat-color-slate-8": {
    default: "rgba(185, 187, 198, 1.00)",
    [DARK]: "rgba(90, 97, 105, 1.00)",
  },
  "--oat-color-slate-9": {
    default: "rgba(139, 141, 152, 1.00)",
    [DARK]: "rgba(105, 110, 119, 1.00)",
  },
  "--oat-color-slate-10": {
    default: "rgba(128, 131, 141, 1.00)",
    [DARK]: "rgba(119, 123, 132, 1.00)",
  },
  "--oat-color-slate-11": {
    default: "rgba(96, 100, 108, 1.00)",
    [DARK]: "rgba(176, 180, 186, 1.00)",
  },
  "--oat-color-slate-12": {
    default: "rgba(28, 32, 36, 1.00)",
    [DARK]: "rgba(237, 238, 240, 1.00)",
  },
});

export const spacing = stylex.defineVars({
  none: "0px",
  xsmall: "4px",
  small: "8px",
  medium: "12px",
  large: "20px",
  xlarge: "32px",
  xxlarge: "48px",
  xxxlarge: "96px",
});
