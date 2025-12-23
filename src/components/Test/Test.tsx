import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  base: {
    color: "grey",
    fontSize: 16,
    lineHeight: 1.5,
  },
});

const Test = () => {
  return <div {...stylex.props(styles.base)}>Test</div>;
};

export default Test;
