import { defineVars } from "@stylexjs/stylex";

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

export const space = defineVars({
  0: "0px",
  1: "2px",
  2: "4px",
  3: "8px",
  4: "16px",
  5: "24px",
  6: "32px",
  7: "48px",
  8: "64px",
  9: "96px",
  10: "128px",
  11: "192px",
  12: "256px",
  13: "512px",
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
