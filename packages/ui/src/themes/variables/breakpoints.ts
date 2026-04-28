// We have to keep 2 copies because our NodeJS scripts can't run StyleX files easily
// so this is a simple workaround
export const BREAKPOINT_MEDIA_QUERIES = {
  // Smallest breakpoint = default (StyleX terminology + styling paradigm)
  default: "@media (min-width: 520px)",
  sm: "@media (min-width: 768px)",
  md: "@media (min-width: 1024px)",
  lg: "@media (min-width: 1280px)",
  xl: "@media (min-width: 1640px)",
};
