import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, PropsWithChildren } from "react";
import { flex, flexGap } from "../../themes/variants/flex.stylex";

const styles = stylex.create({
  container: {
    margin: 0,
    padding: 0,
  },
});

type Props = {
  style?: stylex.StyleXStyles;
  centered: boolean;
  wrap: boolean;
  vertical: boolean;
  gap: keyof typeof flexGap;
};

const Stack = ({
  style,
  centered,
  wrap,
  vertical,
  gap = 1,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  return (
    <div
      {...stylex.props(
        styles.container,
        flex.base,
        centered && flex.centered,
        wrap && flex.wrap,
        vertical && flex.vertical,
        flexGap[gap],
        style,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Stack;
