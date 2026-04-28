import * as stylex from "@stylexjs/stylex";
import { accent } from "../variables/accent.stylex";

export const surfaceVariants = stylex.create({
  solid: {
    backgroundColor: accent[12],
    color: accent[1],
  },
  soft: {
    backgroundColor: accent["alpha-8"],
    color: accent[3],
  },
  surface: {
    backgroundColor: accent["alpha-3"],
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: accent[9],
    color: accent[9],
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: accent[9],
    color: accent[9],
  },
  ghost: {
    backgroundColor: "transparent",
    color: accent[9],
  },
});

export const surfaceInteractiveVariants = stylex.create({
  solid: {
    backgroundColor: {
      default: accent[12],
      ":hover": accent[11],
      ":active": accent[10],
    },
  },
  soft: {
    backgroundColor: {
      default: accent["alpha-8"],
      ":hover": accent["alpha-7"],
      ":active": accent["alpha-9"],
    },
  },
  surface: {
    backgroundColor: {
      default: accent["alpha-3"],
      ":hover": accent["alpha-4"],
      ":active": accent["alpha-5"],
    },
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: {
      default: accent[9],
      ":hover": accent[8],
      ":active": accent[7],
    },
  },
  outline: {
    backgroundColor: {
      default: "transparent",
      ":hover": accent["alpha-3"],
      ":active": accent["alpha-4"],
    },
    borderColor: {
      default: accent[9],
      ":hover": accent[8],
      ":active": accent[7],
    },
  },
  ghost: {
    backgroundColor: {
      default: "transparent",
      ":hover": accent["alpha-3"],
      ":active": accent["alpha-4"],
    },
  },
});
