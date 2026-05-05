import { defineRecipe } from "@pandacss/dev";
import { surfaceInteractiveVariants } from "../variants/surface";

const buttonRecipe = defineRecipe({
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
    borderRadius: 2,
    borderWidth: 0,
    lineHeight: 2,
  },
  variants: {
    surface: surfaceInteractiveVariants,
    size: {
      1: {
        fontSize: 1,
        paddingLeft: 2,
        paddingRight: 2,
      },
      2: {
        fontSize: 2,
        paddingLeft: 3,
        paddingRight: 3,
      },
      3: {
        fontSize: 3,
        paddingLeft: 4,
        paddingRight: 4,
      },
      4: {
        fontSize: 4,
        paddingLeft: 5,
        paddingRight: 5,
      },
    },
  },
  defaultVariants: {
    surface: "solid",
    size: 2,
  },
});

export default buttonRecipe;
