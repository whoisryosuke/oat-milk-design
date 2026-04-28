import React, {
  ButtonHTMLAttributes,
  CSSProperties,
  HTMLProps,
  PropsWithChildren,
} from "react";
import * as stylex from "@stylexjs/stylex";
import { colors } from "../../themes/variables/colors.stylex";
import { space } from "../../themes/variables/spacing.stylex";
import {
  fonts,
  fontSizes,
  fontWeights,
} from "../../themes/variables/typography.stylex";
import {
  surfaceInteractiveVariants,
  surfaceVariants,
} from "../../themes/variants/surface.stylex";
import {
  accentThemes,
  AccentThemes,
} from "../../themes/variables/accent.stylex";
import cx from "classnames";
import { radius } from "../../themes/variables/radius.stylex";
import { gray } from "../../themes/variables/gray.stylex";
import { flex } from "../../themes/variants/flex.stylex";

const sizeStyles = stylex.create({
  1: {
    fontSize: fontSizes["--oat-font-size-1"],
    paddingLeft: space["--oat-space-2"],
    paddingRight: space["--oat-space-2"],
  },
  2: {
    fontSize: fontSizes["--oat-font-size-2"],
    paddingLeft: space["--oat-space-3"],
    paddingRight: space["--oat-space-3"],
  },
  3: {
    fontSize: fontSizes["--oat-font-size-3"],
    paddingLeft: space["--oat-space-4"],
    paddingRight: space["--oat-space-4"],
  },
  4: {
    fontSize: fontSizes["--oat-font-size-4"],
    paddingLeft: space["--oat-space-5"],
    paddingRight: space["--oat-space-5"],
  },
});

const styles = stylex.create({
  button: {
    fontFamily: fonts.body,
    gap: space["--oat-space-2"],
    fontWeight: fontWeights["--oat-font-weight-bold"],
    color: gray[12],
    backgroundColor: gray[2],
    borderRadius: radius["--oat-radius-1"],
    borderWidth: 0,
    lineHeight: 2,
  },
});

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: keyof typeof sizeStyles;
  variant?: keyof typeof surfaceVariants;
  color?: AccentThemes;
  className?: string;
  style?: CSSProperties;
};

const Button = ({
  size = 2,
  variant = "solid",
  color,
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const colorTheme =
    color && color in accentThemes ? accentThemes[color] : undefined;
  const sx = stylex.props(
    colorTheme,
    flex.base,
    flex.centered,
    styles.button,
    variant && surfaceVariants[variant],
    variant && surfaceInteractiveVariants[variant],
    sizeStyles[size],
  );
  return (
    <button
      className={cx(sx.className, className)}
      style={{
        ...sx.style,
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
