import { CSSProperties } from "react";
import {
  BREAKPOINT_MEDIA_QUERIES_MAP,
  ResponsiveStyleProp,
} from "../../themes/variables/breakpoints.stylex";
import { space } from "../../themes/variables/spacing.stylex";
import {
  fontSizes,
  fontWeights,
} from "../../themes/variables/typography.stylex";
import { responsive } from "../../themes/variants/responsive.stylex";
import { colors } from "../../themes/variables/colors.stylex";

const CSS_SHORTHAND_MAP = {
  ml: [responsive.marginLeft],
  mr: [responsive.marginRight],
  mt: [responsive.marginTop],
  mb: [responsive.marginBottom],
  mx: [responsive.marginLeft, responsive.marginRight],
  my: [responsive.marginTop, responsive.marginBottom],
  pl: [responsive.paddingLeft],
  pr: [responsive.paddingRight],
  pt: [responsive.paddingTop],
  pb: [responsive.paddingBottom],
  px: [responsive.paddingLeft, responsive.paddingRight],
  py: [responsive.paddingTop, responsive.paddingBottom],
};

export type PropToTokenMapItem = {
  name: string;
  vars: any;
};
export type PropToTokenMap = Record<string, PropToTokenMapItem>;

// Helpers that map style props to design tokens
/**
 * Maps prop names to their design tokens.
 * Any `space` token is considered default (to save on space)
 */
export const LAYOUT_PROP_TO_TOKEN = {
  default: { name: "space", vars: space },
  // Since we auto grab tokens - and default to space tokens,
  // edge case for flex prop which get confused for tokens.
  // e.g. `flex={1}` is valid flex - but might become `--oat-space-1`
  flex: { name: "", vars: {} },
} satisfies Record<string, PropToTokenMapItem>;

export const TEXT_PROP_TO_TOKEN = {
  fontWeight: { name: "font-weight", vars: fontWeights },
  default: { name: "font-size", vars: fontSizes },
} satisfies Record<string, PropToTokenMapItem>;

export const COLOR_PROP_TO_TOKEN = {
  default: { name: "", vars: colors },
} satisfies Record<string, PropToTokenMapItem>;

const isObject = (val: any) => {
  return val !== null && typeof val === "object" && !Array.isArray(val);
};

export type StyleProp =
  | keyof typeof responsive
  | keyof typeof CSS_SHORTHAND_MAP;

export function getTokenForProp(
  /**
   * CSS props (e.g. width, height, etc)
   */
  prop: string,
  /**
   * User value (could be token "key" or raw CSS value)
   */
  value: string | Record<string, any>,
  tokenMap: PropToTokenMap,
) {
  const propToToken = prop in tokenMap ? tokenMap[prop] : tokenMap.default;
  const tokenPrefix = propToToken.name == "" ? "" : `-${propToToken.name}`;
  const tokenName = `--oat${tokenPrefix}-${value}`;
  const propValue = tokenName in propToToken.vars ? `var(${tokenName})` : value;

  return propValue;
}

export function handleResponsiveProps(
  props: Partial<Record<string, ResponsiveStyleProp<any> | any | undefined>>,
  tokenMap: PropToTokenMap,
  styles: Record<string, any>,
) {
  // Generate inline styles (aka CSS vars)
  const inlineStyles: Record<string, any> = {};

  // Determine CSS classes to pass.
  // We do this because if we pass all responsive styles to user,
  // it would override external StyleX definitions they pass in.
  const classNames = [];

  // Loop over all props (width, height, etc)
  for (const key in props) {
    // Cast 'prop' to keyof MyProps to access values safely
    const prop = key as keyof typeof props;
    // Prop is undefined? Skip.
    if (props[prop] == undefined) continue;

    // Find appropriate CSS class name
    const responsiveClassName =
      prop in styles ? [styles[prop as keyof typeof styles]] : undefined;
    // Because shorthand values require 2 classes, we check for those first
    const className =
      prop in CSS_SHORTHAND_MAP
        ? CSS_SHORTHAND_MAP[prop as keyof typeof CSS_SHORTHAND_MAP]
        : responsiveClassName;
    // No className? That means we don't support this prop - skip it.
    if (className == undefined) continue;
    classNames.push(...className);

    // Check if prop value exists as design token
    // e.g. `width={3}` translates to `width: var(--oat-space-3)`
    const propValue = getTokenForProp(prop, props[prop], tokenMap);

    // Not responsive? Just pass it as a regular var
    if (!isObject(propValue) && !Array.isArray(propValue)) {
      const cssVarName = `--${prop}`;
      inlineStyles[cssVarName] = propValue;
      continue;
    }

    // Loop over each responsive breakpoint item
    // Quick type cast - not technically necessary - but stops TS from barking
    const breakpointValues = propValue as Record<string, any>;
    for (const breakpoint in breakpointValues) {
      // We generate a CSS class name for each breakpoint(e.g. `--width-md`)
      // Default breakpoint has no suffix (e.g. `--width`)
      const breakpointKey =
        breakpoint as keyof typeof BREAKPOINT_MEDIA_QUERIES_MAP;
      const breakpointVar = breakpoint == "default" ? "" : `-${breakpoint}`;
      const cssVarName = `--${prop}${breakpointVar}`;

      const breakpointValue = getTokenForProp(
        prop,
        breakpointValues[breakpointKey],
        tokenMap,
      );
      inlineStyles[cssVarName] = breakpointValue;
    }
  }

  return {
    className: classNames,
    // Assert CSS props type because we use CSS vars (which aren't included by default)
    style: inlineStyles as CSSProperties,
  };
}
