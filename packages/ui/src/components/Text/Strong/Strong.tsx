import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import cx from "classnames";
import { fontWeights } from "../../../themes/variables/typography.stylex";
import { truncateStyles } from "../../../themes/variants/typography.stylex";

const styles = stylex.create({
  container: {
    fontFamily: "inherit",
    fontWeight: fontWeights["--oat-font-weight-bold"],
    lineHeight: "inherit",
    color: "inherit",
    margin: 0,
    padding: 0,
  },
});

type Props = {
  truncate?: boolean;
  className?: string;
  style?: CSSProperties;
};

const Strong = ({
  truncate,
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const sx = stylex.props(
    styles.container,
    truncate && truncateStyles.truncate,
  );
  return (
    <strong
      className={cx(sx.className, className)}
      style={{ ...sx.style, ...style }}
      {...props}
    >
      {children}
    </strong>
  );
};

export default Strong;
