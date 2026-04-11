import * as stylex from "@stylexjs/stylex";
import { accent } from "../variables/accent.stylex";
import { gray } from "../variables/gray.stylex";

export const surfaceVariants = stylex.create({
  solid: {
    backgroundColor: {
      default: accent[11],
      ":hover": accent[11],
      ":active": accent[12],
    },
    color: accent[1],
  },
  soft: {
    backgroundColor: {
      default: accent["alpha-10"],
      ":hover": accent["alpha-9"],
      ":active": accent["alpha-11"],
    },
    color: accent[3],
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: {
      default: accent[9],
      ":hover": accent[8],
      ":active": accent[7],
    },
    color: accent[9],
  },
  ghost: {
    backgroundColor: {
      default: "transparent",
      ":hover": accent["alpha-1"],
      ":active": accent["alpha-11"],
    },
    color: accent[9],
  },
});
