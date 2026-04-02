import { defineConsts } from "@stylexjs/stylex";

// Copied from `./breakpoints.ts`
const BREAKPOINT_MEDIA_QUERIES = {
  // Smallest breakpoint = default (StyleX terminology + styling paradigm)
  default: "@media (min-width: 520px)",
  sm: "@media (min-width: 768px)",
  md: "@media (min-width: 1024px)",
  lg: "@media (min-width: 1280px)",
  xl: "@media (min-width: 1640px)",
};

export const BREAKPOINT_MEDIA_QUERIES_MAP = defineConsts(
  BREAKPOINT_MEDIA_QUERIES,
);
export type ResponsiveStyleProp<T> =
  | Partial<Record<keyof typeof BREAKPOINT_MEDIA_QUERIES_MAP, T>>
  | T;
