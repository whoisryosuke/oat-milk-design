import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import cx from "classnames";

const styles = stylex.create({
  container: {
    display: "flex",
    alignItems: "center",
    height: "1.5em",
  },
});

type Props = {
  className?: string;
  style?: CSSProperties;
};

const CalloutIcon = ({
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const sx = stylex.props(styles.container);
  return (
    <div
      className={cx(sx.className, className)}
      style={{ ...sx.style, ...style }}
      {...props}
    >
      {children}
    </div>
  );
};

export default CalloutIcon;
