import React, { PropsWithChildren } from "react";
import * as stylex from "@stylexjs/stylex";
import { colors } from "../../themes/variables/colors.stylex";
import { radius, space } from "../../themes/variables/spacing.stylex";
import { fonts, fontWeights } from "../../themes/variables/typography.stylex";

const styles = stylex.create({
  container: {
    fontFamily: fonts.body,
    fontWeight: fontWeights["--oat-font-weight-bold"],
    color: colors["--oat-mauve-12"],
    backgroundColor: colors["--oat-mauve-2"],
    padding: space["--oat-space-4"],
    borderRadius: radius[1],
  },
});

type Props = {};

const Button = ({ children, ...props }: PropsWithChildren<Props>) => {
  return (
    <button {...stylex.props(styles.container)} {...props}>
      {children}
    </button>
  );
};

export default Button;
