import {
  styled,
  StyledComponent,
} from "@whoisryosuke/oat-milk-styled-system/jsx";
import { text } from "@whoisryosuke/oat-milk-styled-system/recipes";

type Props = {};
export type TextProps = StyledComponent<"p", Props>;

const Text = styled("p", text);

export default Text;
