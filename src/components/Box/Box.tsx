import React, { PropsWithChildren } from "react";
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

const styles = stylex.create({
  box: {
    margin: 0,
    padding: 0,
  },
});

type Props = {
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

const Box = ({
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
  return (
    <div
      {...stylex.props(
        styles.box,
        ml != undefined && marginLeftStyles[ml],
        mr != undefined && marginRightStyles[mr],
        mt != undefined && marginTopStyles[mt],
        mb != undefined && marginBottomStyles[mb],

        pl != undefined && paddingLeftStyles[pl],
        pr != undefined && paddingRightStyles[pr],
        pt != undefined && paddingTopStyles[pt],
        pb != undefined && paddingBottomStyles[pb],
        style,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Box;
