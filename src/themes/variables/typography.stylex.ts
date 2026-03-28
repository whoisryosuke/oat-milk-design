import { defineVars } from "@stylexjs/stylex";

export const fonts = defineVars({
  body: `'IBM Plex Mono', 'Inter Tight', Helvetiva Neue, Helvetica, Arial, sans-serif`,
  heading: `'IBM Plex Mono', 'Hubot Sans', Montserrat, Helvetica, Arial, sans-serif`,
  monospace: "'IBM Plex Mono', 'Roboto Mono', Menlo, monospace",
});

export const fontWeights = defineVars({
  medium: 500,
  bold: 700,
});

export const fontSizeBase = defineVars({
  0: 12,
  1: 14,
  2: 16,
  3: 20,
  4: 24,
  5: 32,
  6: 48,
  7: 64,
  8: 96,
});

export const fontSizes = defineVars({
  0: `${fontSizeBase[0]}px`,
  1: `${fontSizeBase[1]}px`,
  2: `${fontSizeBase[2]}px`,
  3: `${fontSizeBase[3]}px`,
  4: `${fontSizeBase[4]}px`,
  5: `${fontSizeBase[5]}px`,
  6: `${fontSizeBase[6]}px`,
  7: `${fontSizeBase[7]}px`,
  8: `${fontSizeBase[8]}px`,
});

export const textStyles = defineVars({
  billboard: fontSizeBase["8"],
  title: fontSizeBase["7"],
  h1: fontSizeBase["6"],
  h2: fontSizeBase["5"],
  h3: fontSizeBase["4"],
  h4: fontSizeBase["3"],
  h5: fontSizeBase["2"],
  h6: fontSizeBase["1"],
  p: fontSizeBase["1"],
  label: fontSizeBase["0"],
});
