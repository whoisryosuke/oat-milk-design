import { css } from "@whoisryosuke/oat-milk-styled-system/css";
import {
  styled,
  StyledComponent,
} from "@whoisryosuke/oat-milk-styled-system/jsx";

const blockquoteStyles = css({
  fontFamily: "body",
  fontWeight: "medium",
  lineHeight: 1.5,
  color: "gray.12",
  margin: 0,
  padding: 0,
  borderStyle: "solid",
  borderWidth: 0,
  borderColor: "colorPalette.4",
  paddingLeft: "0.5em",
  borderLeftWidth: "min(max(0.25em, 2px), 16px)",
});

type Props = {};
export type BlockquoteProps = StyledComponent<"blockquote", Props>;

const Blockquote: BlockquoteProps = ({ ...props }) => {
  return (
    <styled.blockquote
      className={blockquoteStyles}
      colorPalette="teal"
      {...props}
    />
  );
};

export default Blockquote;
