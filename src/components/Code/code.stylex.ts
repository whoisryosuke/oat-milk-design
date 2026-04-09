import { createTheme, defineVars } from "@stylexjs/stylex";
import { colors } from "../../themes/variables/colors.stylex";

export const codeColors = defineVars({
  // Solid
  solidBg: colors["--oat-teal-1"],
  solidColor: colors["--oat-teal-9"],

  // Soft
  softBg: colors["--oat-teal-3"],
  softColor: colors["--oat-teal-7"],

  // Outline
  outlineBorder: colors["--oat-teal-3"],
  outlineColor: colors["--oat-teal-7"],
});

// Themes
const tomato = createTheme(codeColors, {
  // Solid
  solidBg: colors["--oat-tomato-1"],
  solidColor: colors["--oat-tomato-9"],

  // Soft
  softBg: colors["--oat-tomato-3"],
  softColor: colors["--oat-tomato-7"],

  // Outline
  outlineBorder: colors["--oat-tomato-3"],
  outlineColor: colors["--oat-tomato-7"],
});

export const codeThemes = {
  tomato,
};

export type CodeThemes = keyof typeof codeThemes;
