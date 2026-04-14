import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, HTMLProps, PropsWithChildren } from "react";
import cx from "classnames";
import { fontSizes } from "../../themes/variables/typography.stylex";
import { space } from "../../themes/variables/spacing.stylex";
import {
  accentThemes,
  AccentThemes,
} from "../../themes/variables/accent.stylex";
import { surfaceVariants } from "../../themes/variants/surface.stylex";
import { radius } from "../../themes/variables/radius.stylex";

export const sizeStyles = stylex.create({
  1: {
    fontSize: fontSizes["--oat-font-size-1"],
    padding: space["--oat-space-1"],
    borderRadius: radius["--oat-radius-1"],
  },
  2: {
    fontSize: fontSizes["--oat-font-size-2"],
    padding: space["--oat-space-2"],
    borderRadius: radius["--oat-radius-2"],
  },
  3: {
    fontSize: fontSizes["--oat-font-size-3"],
    padding: space["--oat-space-3"],
    borderRadius: radius["--oat-radius-3"],
  },
});

const styles = stylex.create({
  textarea: {
    margin: 0,
    padding: 0,
    borderStyle: "none",
  },
});

type Props = HTMLProps<HTMLTextAreaElement> & {
  size?: keyof typeof sizeStyles;
  variant?: keyof typeof surfaceVariants;
  color?: AccentThemes;

  className?: string;
  style?: CSSProperties;
};

const Textarea = ({
  size = 1,
  variant = "outline",
  color = "gray",
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const colorTheme =
    color && color in accentThemes ? accentThemes[color] : undefined;

  const sx = stylex.props(
    colorTheme,
    styles.textarea,
    surfaceVariants[variant],
    sizeStyles[size],
  );
  return (
    <textarea
      className={cx(sx.className, className)}
      style={{ ...sx.style, ...style }}
      {...props}
    >
      {children}
    </textarea>
  );
};

export default Textarea;
