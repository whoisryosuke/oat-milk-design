import type { RecipeVariantRecord } from "@pandacss/dev";

export const surfaceVariants = {
  solid: {
    bg: "colorPalette.12",
    color: "colorPalette.1",
  },
  soft: {
    bg: "colorPalette.alpha-8",
    color: "colorPalette.3",
  },
  surface: {
    bg: "colorPalette.alpha-3",
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: "colorPalette.9",
    color: "colorPalette.9",
  },
  outline: {
    bg: "transparent",
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: "colorPalette.9",
    color: "colorPalette.9",
  },
  ghost: {
    bg: "transparent",
    color: "colorPalette.9",
  },
} satisfies RecipeVariantRecord[string];

// Export the type for use in component props
export type SurfaceVariant = keyof typeof surfaceVariants;
