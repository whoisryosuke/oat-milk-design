import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import cx from "classnames";
import { space } from "../../themes/variables/spacing.stylex";
import { colors } from "../../themes/variables/colors.stylex";
import { fontSizeStyles } from "../../themes/variants/typography.stylex";
import { responsive } from "../../themes/variants/responsive.stylex";
import {
  handleResponsiveProps,
  TEXT_PROP_TO_TOKEN,
} from "@/utils/theming/responsive";
import { ResponsiveStyleProp } from "../../themes/variables/breakpoints.stylex";
import { FontWeightKeys } from "../../themes/variables/typography.stylex";
import { codeColors, CodeThemes, codeThemes } from "./code.stylex";
import {
  accent,
  accentThemes,
  AccentThemes,
} from "../../themes/variables/accent.stylex";
import { gray } from "../../themes/variables/gray.stylex";
import { radius } from "../../themes/variables/radius.stylex";

const variantStyles = stylex.create({
  solid: {
    backgroundColor: accent[12],
    color: accent[1],
  },
  soft: {
    backgroundColor: accent["alpha-10"],
    color: accent[3],
  },
  outline: {
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: accent[9],
    color: accent[9],
  },
  ghost: {
    color: gray[9],
  },
});

const styles = stylex.create({
  code: {
    margin: 0,
    padding: space["--oat-space-2"],
    borderRadius: radius["--oat-radius-1"],
  },
});

type Props = {
  size?: keyof typeof fontSizeStyles;
  variant?: keyof typeof variantStyles;
  weight?: ResponsiveStyleProp<FontWeightKeys>;
  wrap?: ResponsiveStyleProp<CSSProperties["textWrap"]>;
  color?: AccentThemes;
  className?: string;
  style?: CSSProperties;
};

const Code = ({
  size = "0",
  variant = "soft",
  weight: fontWeight,
  wrap: textWrap,
  color,
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const { className: inlineClass, style: inlineStyles } = handleResponsiveProps(
    {
      fontWeight,
      textWrap,
    },
    TEXT_PROP_TO_TOKEN,
    responsive,
  );
  const colorTheme =
    color && color in accentThemes ? accentThemes[color] : undefined;
  const sx = stylex.props(
    colorTheme,
    styles.code,
    variantStyles[variant],
    fontSizeStyles[size],
    inlineClass,
  );

  return (
    <code
      className={cx(
        sx.className,
        variantStyles[variant],
        fontSizeStyles[size],
        className,
      )}
      style={{
        ...sx.style,
        ...inlineStyles,
        ...style,
      }}
      {...props}
    >
      {children}
    </code>
  );
};

export default Code;
