import React, { CSSProperties, ElementType, PropsWithChildren } from "react";
import * as stylex from "@stylexjs/stylex";
import { ResponsiveStyleProp } from "../../themes/variables/breakpoints.stylex";
import {
  responsive,
  responsiveLayout,
} from "../../themes/variants/responsive.stylex";
import {
  handleResponsiveProps,
  LAYOUT_PROP_TO_TOKEN,
} from "@/utils/theming/responsive";
import {
  SpaceRamp,
  type SpaceProp,
} from "../../themes/variables/spacing.stylex";
import cx from "classnames";

const styles = stylex.create({
  box: {
    margin: 0,
    padding: 0,
  },
});

export type BoxProps = {
  // Responsive props
  // Layout
  width?: ResponsiveStyleProp<CSSProperties["width"]>;
  height?: ResponsiveStyleProp<CSSProperties["height"]>;
  minWidth?: ResponsiveStyleProp<CSSProperties["minWidth"]>;
  minHeight?: ResponsiveStyleProp<CSSProperties["minHeight"]>;
  maxWidth?: ResponsiveStyleProp<CSSProperties["maxWidth"]>;
  maxHeight?: ResponsiveStyleProp<CSSProperties["maxHeight"]>;
  display?: ResponsiveStyleProp<CSSProperties["display"]>;
  position?: ResponsiveStyleProp<CSSProperties["position"]>;
  top?: ResponsiveStyleProp<CSSProperties["top"]>;
  left?: ResponsiveStyleProp<CSSProperties["left"]>;
  right?: ResponsiveStyleProp<CSSProperties["right"]>;
  bottom?: ResponsiveStyleProp<CSSProperties["bottom"]>;
  // Flex
  flex?: ResponsiveStyleProp<CSSProperties["flex"]>;
  flexDirection?: ResponsiveStyleProp<CSSProperties["flexDirection"]>;
  flexWrap?: ResponsiveStyleProp<CSSProperties["flexWrap"]>;
  justifyContent?: ResponsiveStyleProp<CSSProperties["justifyContent"]>;
  alignItems?: ResponsiveStyleProp<CSSProperties["alignItems"]>;
  gap?: ResponsiveStyleProp<CSSProperties["gap"]>;

  // Utility props
  // Margin
  ml?: ResponsiveStyleProp<SpaceProp>;
  mr?: ResponsiveStyleProp<SpaceProp>;
  mt?: ResponsiveStyleProp<SpaceProp>;
  mb?: ResponsiveStyleProp<SpaceProp>;
  mx?: ResponsiveStyleProp<SpaceProp>;
  my?: ResponsiveStyleProp<SpaceProp>;

  // Padding
  pl?: ResponsiveStyleProp<SpaceProp>;
  pr?: ResponsiveStyleProp<SpaceProp>;
  pt?: ResponsiveStyleProp<SpaceProp>;
  pb?: ResponsiveStyleProp<SpaceProp>;
  px?: ResponsiveStyleProp<SpaceProp>;
  py?: ResponsiveStyleProp<SpaceProp>;

  // General styles
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
};

const Box = ({
  // Responsive props
  width,
  height,
  minWidth,
  minHeight,
  maxWidth,
  maxHeight,
  display,
  position,
  top,
  left,
  right,
  bottom,
  flex,
  flexDirection,
  flexWrap,
  justifyContent,
  alignItems,
  gap,
  ml,
  mr,
  mt,
  mb,
  mx,
  my,
  pl,
  pr,
  pt,
  pb,
  px,
  py,
  // Generic props
  as: UserComponent,
  children,
  className,
  style,
  ...props
}: PropsWithChildren<BoxProps>) => {
  const Component = UserComponent ?? "div";
  const { className: inlineClass, style: inlineStyles } = handleResponsiveProps(
    {
      width,
      height,
      minWidth,
      minHeight,
      maxWidth,
      maxHeight,
      display,
      position,
      top,
      left,
      right,
      bottom,
      flex,
      flexDirection,
      flexWrap,
      justifyContent,
      alignItems,
      gap,
      ml,
      mr,
      mt,
      mb,
      mx,
      my,
      pl,
      pr,
      pt,
      pb,
      px,
      py,
    },
    LAYOUT_PROP_TO_TOKEN,
    responsive,
  );
  const sx = stylex.props(styles.box, ...inlineClass);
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

export default Box;
