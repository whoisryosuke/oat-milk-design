import { colors } from "../../themes/variables/colors.stylex";
import * as stylex from "@stylexjs/stylex";
import {
  fonts,
  fontSizes,
  fontWeights,
} from "../../themes/variables/typography.stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import {
  fontSizeStyles,
  textStyles,
} from "../../themes/variants/typography.stylex";

const styles = stylex.create({
  text: {
    fontFamily: fonts.body,
    fontWeight: fontWeights.bold,
    color: colors["--oat-mauve-12"],
    margin: 0,
    padding: 0,
  },
});

type Props = {
  as?: "p" | "label" | "h1";
  fontSize?: keyof typeof fontSizeStyles;
  variant?: keyof typeof textStyles;
  style?: stylex.StyleXStyles;
};

const Text = ({
  as: UserComponent,
  children,
  fontSize,
  variant,
  style,
  ...props
}: PropsWithChildren<Props>) => {
  const Component = UserComponent ?? "p";

  return (
    <Component
      {...stylex.props(
        styles.text,
        fontSize && fontSizeStyles[fontSize],
        variant && textStyles[variant],
        style,
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Text;
