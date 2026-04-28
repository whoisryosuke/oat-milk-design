import {
  styled,
  StyledComponent,
} from "@whoisryosuke/oat-milk-styled-system/jsx";
import {
  badge,
  BadgeVariantProps,
} from "@whoisryosuke/oat-milk-styled-system/recipes";

type Props = BadgeVariantProps & {};
export type BadgeProps = StyledComponent<"span", Props>;

const Badge: BadgeProps = ({ size, surface, ...props }) => {
  return (
    <styled.span
      className={badge({ size, surface })}
      colorPalette="blue"
      {...props}
    />
  );
};

export default Badge;
