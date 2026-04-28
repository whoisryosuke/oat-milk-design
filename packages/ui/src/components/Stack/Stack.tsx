import React, { CSSProperties, PropsWithChildren } from "react";
import Box, { BoxProps } from "../Box/Box";

type Props = BoxProps & {};

const Stack = ({ style, children, ...props }: PropsWithChildren<Props>) => {
  return (
    <Box display="flex" {...props}>
      {children}
    </Box>
  );
};

export default Stack;
