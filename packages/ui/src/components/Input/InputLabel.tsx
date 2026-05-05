import Text, { TextComponentType } from "../Text/Text";

const InputLabel: TextComponentType = (props) => {
  return <Text as="label" fontSize={1} color="gray.10" {...props} />;
};

export default InputLabel;
