import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import cx from "classnames";
import Button from "../Button/Button";

const styles = stylex.create({
  container: {
    margin: 0,
    padding: 0,
  },
});

type Props = {
  target: string;
  className?: string;
  style?: CSSProperties;
};

const TooltipTrigger = ({
  target,
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const sx = stylex.props(styles.container);
  return (
    <Button
      popoverTarget={target}
      className={cx(sx.className, className)}
      style={{ ...sx.style, ...style, anchorName: `--tooltip-${target}` }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default TooltipTrigger;
