import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import cx from "classnames";
import {
  accent,
  accentThemes,
  AccentThemes,
} from "../../themes/variables/accent.stylex";
import { fontSizes } from "../../themes/variables/typography.stylex";
import { space } from "../../themes/variables/spacing.stylex";
import { radius } from "../../themes/variables/radius.stylex";
import { flex } from "../../themes/variants/flex.stylex";
import { surfaceVariants } from "../../themes/variants/surface.stylex";

/**
 * I'd use the shared surface variants, but those have interaction baked in.
 * So this is a copy of that without those CSS selectors.
 * And it requires less variants technically (like no ghost).
 */
// export const surfaceVariants = stylex.create({
//   // solid: {
//   //   backgroundColor: accent[12],
//   //   color: accent[1],
//   // },
//   soft: {
//     backgroundColor: accent["alpha-8"],
//     color: accent[3],
//   },
//   surface: {
//     backgroundColor: accent["alpha-3"],
//     borderWidth: "1.5px",
//     borderStyle: "solid",
//     borderColor: accent[9],
//     color: accent[9],
//   },
//   outline: {
//     backgroundColor: "transparent",
//     borderWidth: "1.5px",
//     borderStyle: "solid",
//     borderColor: accent[9],
//     color: accent[9],
//   },
// });

const sizeStyles = stylex.create({
  1: {
    fontSize: fontSizes["--oat-font-size-1"],
    padding: space["--oat-space-2"],
  },
  2: {
    fontSize: fontSizes["--oat-font-size-2"],
    padding: space["--oat-space-3"],
  },
  3: {
    fontSize: fontSizes["--oat-font-size-3"],
    padding: space["--oat-space-4"],
  },
});

const styles = stylex.create({
  container: {
    margin: 0,
    padding: 0,
    borderRadius: radius["--oat-radius-1"],
    gap: space["--oat-space-2"],
  },
});

type Props = {
  size?: keyof typeof sizeStyles;
  variant?: keyof typeof surfaceVariants;
  color?: AccentThemes;
  className?: string;
  style?: CSSProperties;
};

const CalloutContainer = ({
  size = 1,
  color,
  variant = "soft",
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
    styles.container,
    surfaceVariants[variant],
    sizeStyles[size],
  );
  return (
    <div
      className={cx(sx.className, className)}
      style={{ ...sx.style, ...style }}
      {...props}
    >
      {children}
    </div>
  );
};
export default CalloutContainer;
