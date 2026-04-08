import { colors } from "../../themes/variables/colors.stylex";
import * as stylex from "@stylexjs/stylex";
import { fonts, fontWeights } from "../../themes/variables/typography.stylex";
import React, { CSSProperties, ElementType, PropsWithChildren } from "react";
import { textStyles } from "../../themes/variants/typography.stylex";
import { ResponsiveStyleProp } from "../../themes/variables/breakpoints.stylex";
import {
  handleResponsiveProps,
  TEXT_PROP_TO_TOKEN,
} from "@/utils/theming/responsive";
import { responsive } from "../../themes/variants/responsive.stylex";
import cx from "classnames";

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
  // Responsive props
  fontSize?: ResponsiveStyleProp<CSSProperties["fontSize"]>;
  fontWeight?: ResponsiveStyleProp<CSSProperties["fontWeight"]>;
  textAlign?: ResponsiveStyleProp<CSSProperties["textAlign"]>;
  textWrap?: ResponsiveStyleProp<CSSProperties["textWrap"]>;

  // Variant props
  variant?: keyof typeof textStyles;

  // General styles
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
};

const Text = ({
  as: UserComponent,
  children,
  fontSize,
  fontWeight,
  textAlign,
  textWrap,
  variant,
  className,
  style,
  ...props
}: PropsWithChildren<Props>) => {
  const Component = UserComponent ?? "p";
  const { className: inlineClass, style: inlineStyles } = handleResponsiveProps(
    {
      fontSize,
      fontWeight,
      textAlign,
      textWrap,
    },
    TEXT_PROP_TO_TOKEN,
    responsive,
  );
  const sx = stylex.props(
    styles.text,
    variant && textStyles[variant],
    ...inlineClass,
  );

  return (
    <Component
      {...props}
      className={cx(sx.className, inlineClass, className)}
      style={{
        ...sx.style,
        ...inlineStyles,
        ...style,
      }}
    >
      {children}
    </Component>
  );
};

export default Text;
