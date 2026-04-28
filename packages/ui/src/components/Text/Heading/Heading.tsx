import { PropsWithChildren } from "react";
import Text, { TextProps } from "../Text";

type Props = TextProps;

const Heading = ({ ...props }: PropsWithChildren<Props>) => {
  return <Text as="h1" fontWeight="bold" textStyle="4xl" mb="1" {...props} />;
};

export default Heading;
