import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  violet: {
    backgroundColor: {
      default: "blueviolet",
      ":hover": "darkviolet",
    },
    color: "white",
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
