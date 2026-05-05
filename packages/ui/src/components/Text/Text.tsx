import {
  styled,
  StyledComponent,
} from "@whoisryosuke/oat-milk-styled-system/jsx";
import { text } from "@whoisryosuke/oat-milk-styled-system/recipes";

export type TextProps = {};
export type TextComponentType = StyledComponent<"p", TextProps>;

const Text = styled("p", text);

export default Text;
