import React, { CSSProperties, PropsWithChildren } from "react";
import * as stylex from "@stylexjs/stylex";
import {
  marginBottomStyles,
  marginLeftStyles,
  marginRightStyles,
  marginTopStyles,
} from "../../themes/variants/margin.stylex";
import {
  paddingBottomStyles,
  paddingLeftStyles,
  paddingRightStyles,
  paddingTopStyles,
} from "../../themes/variants/padding.stylex";
import {
  BREAKPOINT_MEDIA_QUERIES_MAP,
  BREAKPOINT_MEDIA_QUERIES_MAP as MP,
  ResponsiveStyleProp,
} from "../../themes/variables/breakpoints.stylex";
import { responsive } from "../../themes/variants/responsive.stylex";
import { space } from "../../themes/variables/spacing.stylex";
import { fontSizes } from "../../themes/variables/typography.stylex";
import { handleResponsiveProps } from "@/utils/theming/responsive";

const styles = stylex.create({
  box: {
    margin: 0,
    padding: 0,
    width: {
      default: "var(--width, auto)",
      [MP.sm]: "var(--width-sm, var(--width))",
    },
  },
});

type Props = {
  // Responsive props
  width: ResponsiveStyleProp<CSSProperties["width"]>;

  // Utility props
  // Margin
  ml?: keyof typeof marginLeftStyles;
  mr?: keyof typeof marginRightStyles;
  mt?: keyof typeof marginTopStyles;
  mb?: keyof typeof marginBottomStyles;

  // Padding
  pl?: keyof typeof paddingLeftStyles;
  pr?: keyof typeof paddingRightStyles;
  pt?: keyof typeof paddingTopStyles;
  pb?: keyof typeof paddingBottomStyles;
  style?: stylex.StyleXStyles;
};

const Box = ({
  width,
  ml,
  mr,
  mt,
  mb,
  pl,
  pr,
  pt,
  pb,
  children,
  style,
  ...props
}: PropsWithChildren<Props>) => {
  const inlineStyles = handleResponsiveProps({
    width,
    ml,
    mr,
    mt,
    mb,
    pl,
    pr,
    pt,
    pb,
  });
  return (
    <div
      {...stylex.props(styles.box, responsive.layout, style)}
      style={inlineStyles}
      {...props}
    >
      {children}
    </div>
  );
};

export default Box;
