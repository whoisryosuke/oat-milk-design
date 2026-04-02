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

const isObject = (val: any) => {
  return val !== null && typeof val === "object" && !Array.isArray(val);
};

function handleResponsiveProps(
  props: Record<string, ResponsiveStyleProp<any> | any | undefined>,
) {
  const inlineStyles = {} as Record<string, any>;

  // Loop over all props (width, height, etc)
  for (const prop in props) {
    const propValue = Number.isInteger(props[prop])
      ? `var(--oat-space-${props[prop]})`
      : props[prop];
    // Prop is undefined? Skip.
    if (propValue == undefined) continue;

    // Not responsive? Just pass it as a regular var
    if (!isObject(propValue) && !Array.isArray(propValue)) {
      const cssVarName = `--${prop}`;
      inlineStyles[cssVarName] = propValue;
      continue;
    }

    // Loop over each responsive breakpoint item
    for (const breakpoint in propValue) {
      // We generate a CSS class name for each breakpoint(e.g. `--width-md`)
      // Default breakpoint has no suffix (e.g. `--width`)
      const breakpointKey =
        breakpoint as keyof typeof BREAKPOINT_MEDIA_QUERIES_MAP;
      const breakpointVar = breakpoint == "default" ? "" : `-${breakpoint}`;
      const cssVarName = `--${prop}${breakpointVar}`;

      inlineStyles[cssVarName] = propValue[breakpointKey];
    }
  }
  // Assert CSS props type because we use CSS vars (which aren't included by default)
  return inlineStyles as CSSProperties;
}

const Box = ({
  width = { default: "100px", sm: "420px" },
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
      {...stylex.props(
        styles.box,
        responsive.layout,
        // ml != undefined && marginLeftStyles[ml],
        // mr != undefined && marginRightStyles[mr],
        // mt != undefined && marginTopStyles[mt],
        // mb != undefined && marginBottomStyles[mb],

        // pl != undefined && paddingLeftStyles[pl],
        // pr != undefined && paddingRightStyles[pr],
        // pt != undefined && paddingTopStyles[pt],
        // pb != undefined && paddingBottomStyles[pb],
        style,
      )}
      style={inlineStyles}
      {...props}
    >
      {children}
    </div>
  );
};

export default Box;
