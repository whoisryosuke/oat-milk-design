import {
  styled,
  StyledComponent,
} from "@whoisryosuke/oat-milk-styled-system/jsx";
import {
  button,
  ButtonVariantProps,
} from "@whoisryosuke/oat-milk-styled-system/recipes";

type Props = ButtonVariantProps & {};
export type ButtonProps = StyledComponent<"button", Props>;

const Button = styled("button", button);

export default Button;
