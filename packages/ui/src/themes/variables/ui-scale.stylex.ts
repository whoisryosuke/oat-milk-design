import { createTheme, defineVars } from "@stylexjs/stylex";

export const uiScale = defineVars({
  "--ui-scale": "1",
});

const large = createTheme(uiScale, {
  "--ui-scale": "1.1",
});
const small = createTheme(uiScale, {
  "--ui-scale": "0.9",
});

export const uiScaleThemes = {
  large,
  small,
};

export type UIScaleThemes = keyof typeof uiScaleThemes;
