import { PropsWithChildren } from "react";
import Text, { type TextProps } from "../Text";
import { type TextStyles } from "../../../themes/tokens";
import { fonts } from "../../../themes/variables/typography.stylex";
import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  heading: {
    fontFamily: fonts.heading,
  },
});

type Props = TextProps & {
  type: Exclude<TextStyles, "p" | "label">;
};

const Heading = ({ type = "h1", ...props }: PropsWithChildren<Props>) => {
  const element = type == "billboard" ? "h1" : type;
  const sx = stylex.props(styles.heading);
  return (
    <Text as={element} className={sx.className} variant={type} {...props} />
  );
};

export default Heading;
