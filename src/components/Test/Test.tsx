import * as stylex from "@stylexjs/stylex";
import { colors } from "../../themes/variables/colors.stylex";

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
};

const Test = ({ variant, ...props }: Props) => {
  return (
    <div {...props} {...stylex.props(styles[variant])}>
      Test
    </div>
  );
};

export default Test;
