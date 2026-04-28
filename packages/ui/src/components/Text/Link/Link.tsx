import { HTMLProps, PropsWithChildren } from "react";
import Text, { type TextProps } from "../Text";
import { type TextStyles } from "../../../themes/tokens";
import { fonts } from "../../../themes/variables/typography.stylex";
import * as stylex from "@stylexjs/stylex";
import { colors } from "../../../themes/variables/colors.stylex";

const underlineStyles = stylex.create({
  base: {
    textDecorationStyle: "solid",
    textDecorationThickness: "min(2px,max(1px,.05em))",
    textDecorationOffset: "calc(.025em + 2px)",
  },
  auto: {
    textDecorationLine: {
      default: "inherit",
      ":hover": "inherit",
    },
    textDecorationStyle: "solid",
    textDecorationThickness: "min(2px,max(1px,.05em))",
    textDecorationOffset: "calc(.025em + 2px)",
  },
  always: {
    textDecorationLine: {
      default: "none",
      ":hover": "underline",
    },
  },
  hover: {
    textDecorationLine: {
      default: "none",
      ":hover": "underline",
    },
  },
  none: {
    textDecorationLine: "none",
  },
});

const styles = stylex.create({
  link: {
    color: colors["--oat-teal-4"],
  },
});

type Props = Exclude<TextProps, "as"> &
  HTMLProps<HTMLAnchorElement> & {
    underline?: Exclude<keyof typeof underlineStyles, "base">;
  };

const Link = ({ underline = "hover", ...props }: PropsWithChildren<Props>) => {
  const sx = stylex.props(
    styles.link,
    underlineStyles.base,
    underlineStyles[underline],
  );
  return <Text as={"a"} className={sx.className} {...props} />;
};

export default Link;
