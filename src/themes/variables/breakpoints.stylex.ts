import { defineConsts } from "@stylexjs/stylex";

export const BREAKPOINT_MEDIA_QUERIES_MAP = defineConsts({
  // Smallest breakpoint = default (StyleX terminology + styling paradigm)
  default: "@media (min-width: 520px)",
  sm: "@media (min-width: 768px)",
});
export type ResponsiveStyleProp<T> = Partial<
  Record<keyof typeof BREAKPOINT_MEDIA_QUERIES_MAP, T>
>;
