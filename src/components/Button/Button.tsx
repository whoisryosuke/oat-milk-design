import React from "react";
import * as stylex from "@stylexjs/stylex";
import { colors } from "../../themes/variables/colors.stylex";
import { radius, space } from "../../themes/variables/spacing.stylex";
import { fonts, fontWeights } from "../../themes/variables/typography.stylex";

const styles = stylex.create({
  container: {
    fontFamily: fonts.body,
    fontWeight: fontWeights.bold,
    color: colors["--oat-mauve-1"],
    backgroundColor: colors["--oat-mauve-12"],
    padding: space[4],
    borderRadius: radius[1],
  },
});

type Props = {};

const Button = (props: Props) => {
  return <div {...stylex.props(styles.container)}>Button</div>;
};

export default Button;
