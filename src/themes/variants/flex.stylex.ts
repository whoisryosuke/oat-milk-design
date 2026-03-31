import { create } from "@stylexjs/stylex";
import { space } from "../variables/spacing.stylex";

export const flex = create({
  base: {
    display: "flex",
  },
  vertical: {
    flexDirection: "column",
  },
  spaced: {
    justifyContent: "space-between",
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  wrap: {
    flexWrap: "wrap",
  },
});

export const flexGap = create({
  0: {
    gap: space[0],
  },
  1: {
    gap: space[1],
  },
  2: {
    gap: space[2],
  },
  3: {
    gap: space[3],
  },
  4: {
    gap: space[4],
  },
  5: {
    gap: space[5],
  },
  6: {
    gap: space[6],
  },
  7: {
    gap: space[7],
  },
  8: {
    gap: space[8],
  },
  9: {
    gap: space[9],
  },
  10: {
    gap: space[10],
  },
  11: {
    gap: space[11],
  },
  12: {
    gap: space[12],
  },
  13: {
    gap: space[13],
  },
});
