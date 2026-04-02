import { CSSProperties } from "react";
import {
  BREAKPOINT_MEDIA_QUERIES_MAP,
  ResponsiveStyleProp,
} from "../../themes/variables/breakpoints.stylex";
import { space } from "../../themes/variables/spacing.stylex";
import { fontSizes } from "../../themes/variables/typography.stylex";

/**
 * Maps prop names to their design tokens.
 * Any `space` token is considered default (to save on space)
 */
const PROP_TO_TOKEN_MAP = {
  fontSize: { name: "fontSize", vars: fontSizes },
  default: { name: "space", vars: space },
};

const isObject = (val: any) => {
  return val !== null && typeof val === "object" && !Array.isArray(val);
};

export function handleResponsiveProps(
  props: Record<string, ResponsiveStyleProp<any> | any | undefined>,
) {
  const inlineStyles = {} as Record<string, any>;

  // Loop over all props (width, height, etc)
  for (const prop in props) {
    // Prop is undefined? Skip.
    if (props[prop] == undefined) continue;

    // Check if prop value exists as design token
    // e.g. `width={3}` translates to `width: var(--oat-space-3)`
    const propToToken =
      prop in PROP_TO_TOKEN_MAP
        ? //@ts-ignore - we literally check right above
          PROP_TO_TOKEN_MAP[prop]
        : PROP_TO_TOKEN_MAP.default;
    const tokenName = `--oat-${propToToken.name}-${props[prop]}`;
    const propValue =
      tokenName in propToToken.vars ? `var(${tokenName})` : props[prop];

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
