import type { Preset } from "@pandacss/types";
import { breakpoints } from "./tokens/breakpoints";
import { containerSizes } from "./tokens/containers";
import { keyframes } from "./tokens/keyframes";
import { tokens } from "./tokens/tokens";
import { fontsSemantic, textStyles } from "./tokens/typography";
import { semanticColors } from "./tokens/colors";
import text from "./recipes/Text.recipe";
import buttonRecipe from "./recipes/button.recipe";
import badgeRecipe from "./recipes/badge.recipe";

const definePreset = <T extends Preset>(config: T) => config;

export const oatMilkPreset = definePreset({
  name: "oat-milk-preset",
  theme: {
    keyframes,
    breakpoints,
    tokens,
    textStyles,
    containerSizes,
    recipes: { text, button: buttonRecipe, badge: badgeRecipe },
    semanticTokens: {
      colors: semanticColors,
      fonts: fontsSemantic,
    },
  },
});

export default oatMilkPreset;
