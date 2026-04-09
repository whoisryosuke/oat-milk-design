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

const variantStyles = stylex.create({
  solid: {
    backgroundColor: colors["--oat-teal-1"],
    color: colors["--oat-teal-9"],
  },
  soft: {
    backgroundColor: colors["--oat-teal-3"],
    color: colors["--oat-teal-7"],
  },
  outline: {
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: colors["--oat-teal-3"],
    color: colors["--oat-teal-7"],
  },
  ghost: {
    color: colors["--oat-gray-9"],
  },
});

const styles = stylex.create({
  code: {
    margin: 0,
    padding: space["--oat-space-2"],
    borderRadius: space["--oat-space-2"],
  },
});

type Props = {
  size?: keyof typeof fontSizeStyles;
  variant?: keyof typeof variantStyles;
  weight?: ResponsiveStyleProp<FontWeightKeys>;
  wrap?: ResponsiveStyleProp<CSSProperties["textWrap"]>;
  className?: string;
  style?: CSSProperties;
};

const Code = ({
  size = "0",
  variant = "soft",
  weight: fontWeight,
  wrap: textWrap,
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
  const sx = stylex.props(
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
