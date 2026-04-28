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

export const surfaceInteractiveVariants = {
  solid: {
    color: "colorPalette.1",
    backgroundColor: "colorPalette.12",
    _hover: {
      backgroundColor: "colorPalette.11",
    },
    _active: {
      backgroundColor: "colorPalette.10",
    },
  },
  soft: {
    color: "colorPalette.3",
    backgroundColor: "colorPalette.alpha-8",
    _hover: {
      backgroundColor: "colorPalette.alpha-7",
    },
    _active: {
      backgroundColor: "colorPalette.alpha-9",
    },
  },
  surface: {
    color: "colorPalette.9",
    backgroundColor: "colorPalette.alpha-3",
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: "colorPalette.9",
    _hover: {
      backgroundColor: "colorPalette.alpha-4",
      borderColor: "colorPalette.8",
    },
    _active: {
      backgroundColor: "colorPalette.alpha-5",
      borderColor: "colorPalette.7",
    },
  },
  outline: {
    color: "colorPalette.9",
    backgroundColor: "transparent",
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: "colorPalette.9",
    _hover: {
      backgroundColor: "colorPalette.alpha-3",
      borderColor: "colorPalette.8",
    },
    _active: {
      backgroundColor: "colorPalette.alpha-4",
      borderColor: "colorPalette.7",
    },
  },
  ghost: {
    color: "colorPalette.9",
    backgroundColor: "transparent",
    _hover: {
      backgroundColor: "colorPalette.alpha-3",
    },
    _active: {
      backgroundColor: "colorPalette.alpha-4",
    },
  },
} satisfies RecipeVariantRecord<string>;

// Export the type for use in component props
export type SurfaceVariant = keyof typeof surfaceVariants;
