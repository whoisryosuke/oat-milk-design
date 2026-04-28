import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import cx from "classnames";
import { surfaceVariants } from "../../themes/variants/surface.stylex";
import {
  accentThemes,
  AccentThemes,
} from "../../themes/variables/accent.stylex";
import { space } from "../../themes/variables/spacing.stylex";
import { radius } from "../../themes/variables/radius.stylex";
import { fontSizes } from "../../themes/variables/typography.stylex";

export const sizeStyles = stylex.create({
  1: {
    fontSize: fontSizes["--oat-font-size-1"],
    padding: space["--oat-space-1"],
  },
  2: {
    fontSize: fontSizes["--oat-font-size-1"],
    paddingLeft: space["--oat-space-2"],
    paddingRight: space["--oat-space-2"],
    paddingTop: space["--oat-space-1"],
    paddingBottom: space["--oat-space-1"],
  },
  3: {
    fontSize: fontSizes["--oat-font-size-2"],
    padding: space["--oat-space-2"],
  },
});
const styles = stylex.create({
  container: {
    margin: 0,
    padding: space["--oat-space-2"],
    borderRadius: radius["--oat-radius-1"],
  },
});

type Props = {
  size?: keyof typeof sizeStyles;
  variant?: keyof typeof surfaceVariants;
  color?: AccentThemes;
  className?: string;
  style?: CSSProperties;
};

const Badge = ({
  size = 1,
  variant = "soft",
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
    styles.container,
    surfaceVariants[variant],
    sizeStyles[size],
  );
  return (
    <span
      className={cx(sx.className, className)}
      style={{ ...sx.style, ...style }}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
