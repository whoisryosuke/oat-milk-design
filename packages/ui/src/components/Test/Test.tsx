import * as stylex from "@stylexjs/stylex";
import { colors } from "../../themes/variables/colors.stylex";
import { CSSProperties, useState } from "react";

const styles = stylex.create({
  violet: {
    backgroundColor: {
      default: colors["--oat-slate-1"],
      ":hover": "darkviolet",
    },
    color: colors["--oat-slate-10"],
  },
  gray: {
    backgroundColor: {
      default: "gainsboro",
      ":hover": "lightgray",
    },
  },
  // ... more variants here ...
});

type Props = {
  variant: "violet" | "gray";
  size: Record<string, CSSProperties["width"]>;
};

const Test = ({ variant, ...props }: Props) => {
  const [padding, setPadding] = useState(0);

  const indoorStyle = stylex.create({
    test: {
      padding: 0,
    },
  });

  return (
    <div {...props} {...stylex.props(styles[variant], indoorStyle.test)}>
      Test
    </div>
  );
};

export default Test;
