import * as stylex from "@stylexjs/stylex";
import { accent } from "../variables/accent.stylex";
import { gray } from "../variables/gray.stylex";

export const surfaceVariants = stylex.create({
  solid: {
    backgroundColor: accent[12],
    color: accent[1],
  },
  soft: {
    backgroundColor: accent["alpha-10"],
    color: accent[3],
  },
  outline: {
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: accent[9],
    color: accent[9],
  },
  ghost: {
    color: gray[9],
  },
});
