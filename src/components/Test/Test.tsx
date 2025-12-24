import * as stylex from "@stylexjs/stylex";
import { colors } from "../../themes/tokens.stylex";

const styles = stylex.create({
  violet: {
    backgroundColor: {
      default: colors["--oat-color-slate-1"],
      ":hover": "darkviolet",
    },
    color: colors["--oat-color-slate-10"],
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
};

const Test = ({ variant, ...props }: Props) => {
  return (
    <div {...props} {...stylex.props(styles[variant])}>
      Test
    </div>
  );
};

export default Test;
