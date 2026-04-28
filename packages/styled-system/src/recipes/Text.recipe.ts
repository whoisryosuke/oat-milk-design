import { defineRecipe } from "@pandacss/dev";

const text = defineRecipe({
  className: "text",
  base: {
    color: "inherit",
    fontFamily: "sans",
    fontWeight: "normal",
    lineHeight: 1.5,
    margin: 0,
    padding: 0,
  },
  variants: {},
});

export default text;
