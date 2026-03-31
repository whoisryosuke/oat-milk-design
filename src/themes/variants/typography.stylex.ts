import { create } from "@stylexjs/stylex";
import { fontSizes, fontWeights } from "../variables/typography.stylex";

export const fontSizeStyles = create({
  "0": {
    fontSize: fontSizes[0],
  },
  "1": {
    fontSize: fontSizes[1],
  },
  "2": {
    fontSize: fontSizes[2],
  },
  "3": {
    fontSize: fontSizes[3],
  },
  "4": {
    fontSize: fontSizes[4],
  },
  "5": {
    fontSize: fontSizes[5],
  },
  "6": {
    fontSize: fontSizes[6],
  },
  "7": {
    fontSize: fontSizes[7],
  },
  "8": {
    fontSize: fontSizes[8],
  },
});

export const textStyles = create({
  billboard: {
    fontSize: fontSizes["8"],
    fontWeight: fontWeights.bold,
  },
  title: {
    fontSize: fontSizes["7"],
    fontWeight: fontWeights.bold,
  },
  h1: {
    fontSize: fontSizes["6"],
    fontWeight: fontWeights.bold,
  },
  h2: {
    fontSize: fontSizes["5"],
    fontWeight: fontWeights.bold,
  },
  h3: {
    fontSize: fontSizes["4"],
    fontWeight: fontWeights.bold,
  },
  h4: {
    fontSize: fontSizes["3"],
    fontWeight: fontWeights.bold,
  },
  h5: {
    fontSize: fontSizes["2"],
    fontWeight: fontWeights.bold,
  },
  h6: {
    fontSize: fontSizes["1"],
    fontWeight: fontWeights.bold,
  },
  p: {
    fontSize: fontSizes["1"],
  },
  label: {
    fontSize: fontSizes["0"],
  },
});
