import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import cx from "classnames";
import { truncateStyles } from "../../../themes/variants/typography.stylex";

const styles = stylex.create({
  container: {
    fontStyle: "italic",
    fontFamily: "inherit",
    fontWeight: "inherit",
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

const Em = ({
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
    <em
      className={cx(sx.className, className)}
      style={{ ...sx.style, ...style }}
      {...props}
    >
      {children}
    </em>
  );
};

export default Em;
