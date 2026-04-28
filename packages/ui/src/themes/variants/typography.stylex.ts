import { create } from "@stylexjs/stylex";
import { fontSizes, fontWeights } from "../variables/typography.stylex";

export const fontSizeStyles = create({
  "0": {
    fontSize: fontSizes["--oat-font-size-0"],
  },
  "1": {
    fontSize: fontSizes["--oat-font-size-1"],
  },
  "2": {
    fontSize: fontSizes["--oat-font-size-2"],
  },
  "3": {
    fontSize: fontSizes["--oat-font-size-3"],
  },
  "4": {
    fontSize: fontSizes["--oat-font-size-4"],
  },
  "5": {
    fontSize: fontSizes["--oat-font-size-5"],
  },
  "6": {
    fontSize: fontSizes["--oat-font-size-6"],
  },
  "7": {
    fontSize: fontSizes["--oat-font-size-7"],
  },
  "8": {
    fontSize: fontSizes["--oat-font-size-8"],
  },
});

export const textStyles = create({
  billboard: {
    fontSize: fontSizes["--oat-font-size-8"],
    fontWeight: fontWeights["--oat-font-weight-bold"],
    lineHeight: 1,
  },
  title: {
    fontSize: fontSizes["--oat-font-size-7"],
    fontWeight: fontWeights["--oat-font-weight-bold"],
    lineHeight: 1,
  },
  h1: {
    fontSize: fontSizes["--oat-font-size-6"],
    fontWeight: fontWeights["--oat-font-weight-bold"],
    lineHeight: 1,
  },
  h2: {
    fontSize: fontSizes["--oat-font-size-5"],
    fontWeight: fontWeights["--oat-font-weight-bold"],
    lineHeight: 1,
  },
  h3: {
    fontSize: fontSizes["--oat-font-size-4"],
    fontWeight: fontWeights["--oat-font-weight-bold"],
    lineHeight: 1,
  },
  h4: {
    fontSize: fontSizes["--oat-font-size-3"],
    fontWeight: fontWeights["--oat-font-weight-bold"],
    lineHeight: 1,
  },
  h5: {
    fontSize: fontSizes["--oat-font-size-2"],
    fontWeight: fontWeights["--oat-font-weight-bold"],
    lineHeight: 1,
  },
  h6: {
    fontSize: fontSizes["--oat-font-size-1"],
    fontWeight: fontWeights["--oat-font-weight-bold"],
    lineHeight: 1,
  },
  p: {
    fontSize: fontSizes["--oat-font-size-1"],
    lineHeight: 1.5,
  },
  label: {
    fontSize: fontSizes["--oat-font-size-0"],
    lineHeight: 1.5,
  },
});

export const truncateStyles = create({
  truncate: {
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
});
