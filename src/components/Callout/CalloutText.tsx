import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import cx from "classnames";
import { fonts, fontWeights } from "../../themes/variables/typography.stylex";

const styles = stylex.create({
  text: {
    color: "inherit",
    fontFamily: fonts.body,
    fontWeight: fontWeights["--oat-font-weight-medium"],
    lineHeight: 1.5,
    margin: 0,
    padding: 0,
  },
});

type Props = {
  className?: string;
  style?: CSSProperties;
};

const CalloutText = ({
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const sx = stylex.props(styles.text);
  return (
    <p
      className={cx(sx.className, className)}
      style={{ ...sx.style, ...style }}
      {...props}
    >
      {children}
    </p>
  );
};

export default CalloutText;
