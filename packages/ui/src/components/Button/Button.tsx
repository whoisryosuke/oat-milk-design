import {
  styled,
  StyledComponent,
} from "@whoisryosuke/oat-milk-styled-system/jsx";
import {
  button,
  ButtonVariantProps,
} from "@whoisryosuke/oat-milk-styled-system/recipes";

export type ButtonProps = Partial<ButtonVariantProps> & {};
export type ButtonComponentType = StyledComponent<"button", ButtonProps>;

const Button: ButtonComponentType = ({
  surface = "solid",
  size = "2",
  colorPalette,
  ...props
}) => {
  return (
    <styled.button
      className={button({ surface, size })}
      colorPalette={colorPalette ?? "blue"}
      {...props}
    />
  );
};

export default Button;
