import * as stylex from "@stylexjs/stylex";
import React, { PropsWithChildren } from "react";
import Box, { BoxProps } from "../Box/Box";
import {
  containerSizes,
  containerSizeVars,
  containerStyles,
} from "./container.stylex";
import cx from "classnames";
import {
  handleResponsiveProps,
  PropToTokenMapItem,
} from "@/utils/theming/responsive";
import { ResponsiveStyleProp } from "../../themes/variables/breakpoints.stylex";

export const CONTAINER_PROP_TO_TOKEN = {
  size: { name: "container", vars: containerSizeVars },
} satisfies Record<string, PropToTokenMapItem>;

type Props = BoxProps & {
  size: ResponsiveStyleProp<keyof typeof containerSizes>;
};

const Container = ({
  size,
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const { className: inlineClass, style: inlineStyles } = handleResponsiveProps(
    {
      size,
    },
    CONTAINER_PROP_TO_TOKEN,
    containerStyles,
  );
  const sx = stylex.props(inlineClass);
  return (
    <Box
      {...props}
      className={cx(sx.className, inlineClass, className)}
      style={{
        ...sx.style,
        ...inlineStyles,
        ...style,
      }}
    >
      {children}
    </Box>
  );
};

export default Container;
