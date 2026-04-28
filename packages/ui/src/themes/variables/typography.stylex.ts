import { defineConsts, defineVars } from "@stylexjs/stylex";

export const fonts = defineVars({
  body: `'IBM Plex Mono', 'Inter Tight', Helvetiva Neue, Helvetica, Arial, sans-serif`,
  heading: `'IBM Plex Mono', 'Hubot Sans', Montserrat, Helvetica, Arial, sans-serif`,
  monospace: "'IBM Plex Mono', 'Roboto Mono', Menlo, monospace",
});

export const fontWeightsBase = defineConsts({
  medium: 400,
  bold: 700,
});
export type FontWeightKeys = keyof typeof fontWeightsBase;

export const fontWeights = defineVars({
  "--oat-font-weight-medium": fontWeightsBase.medium,
  "--oat-font-weight-bold": fontWeightsBase.bold,
});

export const fontSizeBase = defineConsts({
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
export type FontSizeKeys = keyof typeof fontSizeBase;

export const fontSizes = defineVars({
  "--oat-font-size-0": `${fontSizeBase[0]}px`,
  "--oat-font-size-1": `${fontSizeBase[1]}px`,
  "--oat-font-size-2": `${fontSizeBase[2]}px`,
  "--oat-font-size-3": `${fontSizeBase[3]}px`,
  "--oat-font-size-4": `${fontSizeBase[4]}px`,
  "--oat-font-size-5": `${fontSizeBase[5]}px`,
  "--oat-font-size-6": `${fontSizeBase[6]}px`,
  "--oat-font-size-7": `${fontSizeBase[7]}px`,
  "--oat-font-size-8": `${fontSizeBase[8]}px`,
});
