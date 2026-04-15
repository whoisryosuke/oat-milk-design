import * as stylex from "@stylexjs/stylex";
import React, { CSSProperties, HTMLProps, PropsWithChildren } from "react";
import cx from "classnames";
import { space } from "../../themes/variables/spacing.stylex";
import { radius } from "../../themes/variables/radius.stylex";
import { colors } from "../../themes/variables/colors.stylex";
import { gray } from "../../themes/variables/gray.stylex";

const styles = stylex.create({
  container: {
    margin: 0,
    paddingLeft: space["--oat-space-2"],
    paddingRight: space["--oat-space-2"],
    paddingTop: space["--oat-space-1"],
    paddingBottom: space["--oat-space-1"],
    borderRadius: radius["--oat-radius-1"],
    backgroundColor: gray[4],
    borderStyle: "none",
    position: "fixed",
    top: "anchor(bottom)",
    left: "anchor(center)",
    translate: "-50% 10px",
  },
});

type Props = HTMLProps<HTMLDivElement> & {
  id: string;
  className?: string;
  style?: CSSProperties;
};

const TooltipPopup = ({
  id,
  className,
  style,
  children,
  ...props
}: PropsWithChildren<Props>) => {
  const sx = stylex.props(styles.container);
  return (
    <div
      id={id}
      className={cx(sx.className, className)}
      style={{ ...sx.style, ...style, positionAnchor: `--tooltip-${id}` }}
      popover="auto"
      {...props}
    >
      {children}
    </div>
  );
};

export default TooltipPopup;
