import { defineRecipe } from "@pandacss/dev";
import {
  surfaceInteractiveVariants,
  surfaceVariants,
} from "../variants/surface";

const badgeRecipe = defineRecipe({
  className: "button",
  base: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    fontFamily: "body",
    gap: 2,
    fontWeight: "bold",
    color: "gray.12",
    backgroundColor: "gray.2",
    borderRadius: 1,
    borderWidth: 0,
    lineHeight: 2,
  },
  variants: {
    surface: surfaceInteractiveVariants,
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
});

export default badgeRecipe;
