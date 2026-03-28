import React from "react";
import * as stylex from "@stylexjs/stylex";
import { colors } from "../../themes/variables/colors.stylex";
import { spacing } from "../../themes/variables/spacing.stylex";

const styles = stylex.create({
  container: {
    color: colors["--oat-mauve-1"],
    backgroundColor: colors["--oat-mauve-12"],
    padding: spacing.medium,
  },
});

type Props = {};

const Button = (props: Props) => {
  return <div {...stylex.props(styles.container)}>Button</div>;
};

export default Button;
