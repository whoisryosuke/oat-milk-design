import React, { CSSProperties, PropsWithChildren } from "react";
import Text, { TextProps } from "../Text";

type Props = TextProps & {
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
  return (
    <Text as="strong" fontWeight="bold" {...props}>
      {children}
    </Text>
  );
};

export default Strong;
