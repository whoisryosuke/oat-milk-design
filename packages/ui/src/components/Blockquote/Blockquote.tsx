import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import { ColorKeys, colors } from "../../themes/variables/colors.stylex";
import { ResponsiveStyleProp } from "../../themes/variables/breakpoints.stylex";
import {
  fonts,
  fontSizes,
  FontWeightKeys,
  fontWeights,
} from "../../themes/variables/typography.stylex";
import {
  COLOR_PROP_TO_TOKEN,
  getTokenForProp,
  handleResponsiveProps,
  TEXT_PROP_TO_TOKEN,
} from "@/utils/theming/responsive";
import { responsive } from "../../themes/variants/responsive.stylex";
import cx from "classnames";
import { fontSizeStyles } from "../../themes/variants/typography.stylex";

const styles = stylex.create({
  blockquote: {
    fontFamily: fonts.body,
    fontWeight: fontWeights["--oat-font-weight-medium"],
    lineHeight: 1.5,
    color: colors["--oat-mauve-12"],
    margin: 0,
    padding: 0,
    borderStyle: "solid",
    borderWidth: 0,
    borderColor: colors["--oat-teal-4"],
    paddingLeft: "0.5em",
    borderLeftWidth: "min(max(0.25em, 2px), 16px)",
  },
});

type Props = {
  size?: keyof typeof fontSizeStyles;
  weight?: ResponsiveStyleProp<FontWeightKeys>;
  wrap?: ResponsiveStyleProp<CSSProperties["textWrap"]>;
  style?: CSSProperties;
  color?: ColorKeys | (string & {}); // TS workaround: allow for autocomplete + custom value
  className?: string;
};

const Blockquote = ({
  size = "1",
  weight: fontWeight,
  wrap: textWrap,
  color: colorProp,
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const { className: inlineClass, style: inlineStyles } = handleResponsiveProps(
    {
      fontWeight,
      textWrap,
    },
    TEXT_PROP_TO_TOKEN,
    responsive,
  );
  const sx = stylex.props(styles.blockquote, fontSizeStyles[size], inlineClass);
  const color =
    colorProp &&
    (getTokenForProp("color", colorProp, COLOR_PROP_TO_TOKEN) as string);

  return (
    <blockquote
      className={cx(sx.className, className)}
      style={{
        ...sx.style,
        ...inlineStyles,
        color,
        ...style,
      }}
      {...props}
    >
      {children}
    </blockquote>
  );
};

export default Blockquote;
