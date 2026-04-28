import { PropsWithChildren } from "react";
import Text, { TextProps } from "../Text";

type Props = TextProps;

const Paragraph = ({ ...props }: PropsWithChildren<Props>) => {
  return <Text mb="1" {...props} />;
};

export default Paragraph;
