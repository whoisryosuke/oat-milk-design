import { create, defineConsts, defineVars } from "@stylexjs/stylex";
import { BREAKPOINT_MEDIA_QUERIES_MAP as MQ } from "../../themes/variables/breakpoints.stylex";

export const containerSizes = defineConsts({
  1: "448px",
  2: "688px",
  3: "880px",
  4: "1136px",
});

export const containerSizeVars = defineVars({
  "--oat-container-1": containerSizes[1],
  "--oat-container-2": containerSizes[2],
  "--oat-container-3": containerSizes[3],
  "--oat-container-4": containerSizes[4],
});

export const containerStyles = create({
  size: {
    width: {
      default: "var(--size, auto)",
      [MQ.sm]: "var(--size-sm, var(--size))",
      [MQ.md]: "var(--size-md, var(--size-sm, var(--size)))",
      [MQ.lg]: "var(--size-lg, var(--size-md, var(--size-sm, var(--size))))",
      [MQ.xl]:
        "var(--size-xl, var(--size-lg, var(--size-md, var(--size-sm, var(--size)))))",
    },
  },
});
