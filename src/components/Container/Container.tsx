import * as stylex from "@stylexjs/stylex";
import React, { PropsWithChildren } from "react";
import Box, { BoxProps } from "../Box/Box";
import { containerStyles } from "./container.stylex";
import cx from "classnames";

type Props = BoxProps & {
  size: keyof typeof containerSizeStyles;
};

const Container = ({
  size,
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const sx = stylex.props(containerSizeStyles[size], style);
  return (
    <Box className={cx(sx.className, className)} style={sx.style} {...props}>
      {children}
    </Box>
  );
};

export default Container;
