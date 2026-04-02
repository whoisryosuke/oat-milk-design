import React, { CSSProperties, PropsWithChildren } from "react";
import * as stylex from "@stylexjs/stylex";
import { ResponsiveStyleProp } from "../../themes/variables/breakpoints.stylex";
import { responsive } from "../../themes/variants/responsive.stylex";
import { handleResponsiveProps } from "@/utils/theming/responsive";
import { type SpaceProp } from "../../themes/variables/spacing.stylex";

const styles = stylex.create({
  box: {
    margin: 0,
    padding: 0,
  },
});

type Props = {
  // Responsive props
  width: ResponsiveStyleProp<CSSProperties["width"]>;
  height: ResponsiveStyleProp<CSSProperties["height"]>;
  minWidth: ResponsiveStyleProp<CSSProperties["minWidth"]>;
  minHeight: ResponsiveStyleProp<CSSProperties["minHeight"]>;
  maxWidth: ResponsiveStyleProp<CSSProperties["maxWidth"]>;
  maxHeight: ResponsiveStyleProp<CSSProperties["maxHeight"]>;
  position: ResponsiveStyleProp<CSSProperties["position"]>;
  top: ResponsiveStyleProp<CSSProperties["top"]>;
  left: ResponsiveStyleProp<CSSProperties["left"]>;
  right: ResponsiveStyleProp<CSSProperties["right"]>;
  bottom: ResponsiveStyleProp<CSSProperties["bottom"]>;

  // Utility props
  // Margin
  ml?: SpaceProp;
  mr?: SpaceProp;
  mt?: SpaceProp;
  mb?: SpaceProp;

  // Padding
  pl?: SpaceProp;
  pr?: SpaceProp;
  pt?: SpaceProp;
  pb?: SpaceProp;
  style?: stylex.StyleXStyles;
};

const Box = ({
  width,
  height,
  minWidth,
  minHeight,
  maxWidth,
  maxHeight,
  position,
  top,
  left,
  right,
  bottom,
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
    height,
    minWidth,
    minHeight,
    maxWidth,
    maxHeight,
    position,
    top,
    left,
    right,
    bottom,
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
