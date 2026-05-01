import { defineRecipe } from "@pandacss/dev";
import {
  surfaceInteractiveVariants,
  surfaceVariants,
} from "../variants/surface";

const badgeRecipe = defineRecipe({
  className: "badge",
  base: {
    margin: 0,
    padding: 2,
    borderRadius: 1,
    fontFamily: "body",
  },
  variants: {
    surface: surfaceVariants,
    size: {
      1: {
        fontSize: 1,
        padding: 1,
      },
      2: {
        fontSize: 1,
        paddingLeft: 2,
        paddingRight: 2,
        paddingTop: 1,
        paddingBottom: 1,
      },
      3: {
        fontSize: 2,
        padding: 2,
      },
    },
  },

  defaultVariants: {
    surface: "surface",
    size: 1,
  },
});

export default badgeRecipe;
