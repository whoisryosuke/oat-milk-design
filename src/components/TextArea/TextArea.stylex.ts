import * as stylex from "@stylexjs/stylex";
import { space } from "../../themes/variables/spacing.stylex";
import { radius } from "../../themes/variables/radius.stylex";
import { accent } from "../../themes/variables/accent.stylex";

export const radiusStyles = stylex.create({
  none: {
    borderRadius: 0,
  },
  small: {
    borderRadius: radius["--oat-radius-1"],
  },
  medium: {
    borderRadius: radius["--oat-radius-3"],
  },
  large: {
    borderRadius: radius["--oat-radius-5"],
  },
  full: {
    borderRadius: "9999px",
  },
});

export const sizeStyles = stylex.create({
  "1": {
    padding: space["--oat-space-3"],
    paddingTop: space["--oat-space-2"],
    paddingBottom: space["--oat-space-2"],
    fontSize: "14px",
    lineHeight: "1.5",
  },
  "2": {
    padding: space["--oat-space-4"],
    paddingTop: space["--oat-space-3"],
    paddingBottom: space["--oat-space-3"],
    fontSize: "16px",
    lineHeight: "1.5",
  },
  "3": {
    padding: space["--oat-space-5"],
    paddingTop: space["--oat-space-4"],
    paddingBottom: space["--oat-space-4"],
    fontSize: "20px",
    lineHeight: "1.5",
  },
});

export const variantStyles = stylex.create({
  classic: {
    backgroundColor: {
      default: accent["alpha-1"],
      ":hover": accent["alpha-2"],
      ":focus": accent["alpha-1"],
      ":focusVisible": accent["alpha-1"],
    },
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: {
      default: accent["alpha-5"],
      ":hover": accent["alpha-6"],
      ":focus": accent["alpha-7"],
      ":focusVisible": accent["alpha-7"],
    },
    color: accent[12],
  },
  surface: {
    backgroundColor: {
      default: accent["alpha-2"],
      ":hover": accent["alpha-3"],
      ":focus": accent["alpha-2"],
      ":focusVisible": accent["alpha-2"],
    },
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: {
      default: accent["alpha-6"],
      ":hover": accent["alpha-7"],
      ":focus": accent["alpha-8"],
      ":focusVisible": accent[8],
    },
    color: accent[12],
  },
  soft: {
    backgroundColor: {
      default: accent["alpha-4"],
      ":hover": accent["alpha-5"],
      ":focus": accent["alpha-4"],
      ":focusVisible": accent["alpha-4"],
    },
    borderWidth: "0px",
    borderStyle: "solid",
    borderColor: "transparent",
    color: accent[12],
  },
});

export const resizeStyles = stylex.create({
  none: {
    resize: "none",
  },
  vertical: {
    resize: "vertical",
  },
  horizontal: {
    resize: "horizontal",
  },
  both: {
    resize: "both",
  },
});
