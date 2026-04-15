import { ColorKeys, colors } from "../../themes/variables/colors.stylex";
import * as stylex from "@stylexjs/stylex";
import { fonts, fontWeights } from "../../themes/variables/typography.stylex";
import React, { CSSProperties, ElementType, PropsWithChildren } from "react";
import { textStyles } from "../../themes/variants/typography.stylex";
import { ResponsiveStyleProp } from "../../themes/variables/breakpoints.stylex";
import {
  COLOR_PROP_TO_TOKEN,
  getTokenForProp,
  handleResponsiveProps,
  TEXT_PROP_TO_TOKEN,
} from "@/utils/theming/responsive";
import { responsive } from "../../themes/variants/responsive.stylex";
import cx from "classnames";
import { TextStyles } from "../../themes/tokens";
import { gray } from "../../themes/variables/gray.stylex";

const styles = stylex.create({
  text: {
    fontFamily: fonts.body,
    fontWeight: fontWeights["--oat-font-weight-medium"],
    lineHeight: 1.5,
    color: gray[12],
    margin: 0,
    padding: 0,
  },
});

export type TextProps = {
  // Responsive props
  fontSize?: ResponsiveStyleProp<CSSProperties["fontSize"]>;
  fontWeight?: ResponsiveStyleProp<CSSProperties["fontWeight"]>;
  textAlign?: ResponsiveStyleProp<CSSProperties["textAlign"]>;
  textWrap?: ResponsiveStyleProp<CSSProperties["textWrap"]>;

  // Variant props
  variant?: keyof typeof textStyles;
  color?: ColorKeys | (string & {}); // TS workaround: allow for autocomplete + custom value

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
  color: colorProp,
  variant,
  className,
  style,
  ...props
}: PropsWithChildren<TextProps>) => {
  const Component = UserComponent ?? "p";
  // Since we let user pass `as`, we check if we have a variant available from that.
  // But we prioritize the `variant` prop first, so user can have their DOM and eat (style) it too.
  const componentKey = UserComponent && UserComponent.toString();
  const actualVariant = variant
    ? variant
    : componentKey && componentKey in textStyles
      ? (componentKey as TextStyles)
      : "p";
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
    actualVariant && textStyles[actualVariant],
    ...inlineClass,
  );
  const color =
    colorProp && getTokenForProp("color", colorProp, COLOR_PROP_TO_TOKEN);

  return (
    <Component
      {...props}
      className={cx(sx.className, inlineClass, className)}
      style={{
        ...sx.style,
        ...inlineStyles,
        color,
        ...style,
      }}
    >
      {children}
    </Component>
  );
};

export default Text;
