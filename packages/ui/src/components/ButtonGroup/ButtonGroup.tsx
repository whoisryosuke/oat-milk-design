import { Dispatch, MouseEvent } from "react";
import Button from "../Button/Button";
import InputLabel from "../Input/InputLabel";
import { Stack, StackProps } from "@whoisryosuke/oat-milk-styled-system/jsx";

type Props = StackProps & {
  label?: string;
  buttons: string[];
  currentButton: string;
  setCurrentButton: Dispatch<string>;
};

const ButtonGroup = ({
  label,
  buttons,
  borderRadius = "2",
  currentButton,
  setCurrentButton,
  direction = "row",
  ...props
}: Props) => {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    setCurrentButton(e.currentTarget.name);
  };

  const numButtonsForArray = buttons.length - 1;
  const isFirst = (index: number) => index == 0;
  const isLast = (index: number) => index == numButtonsForArray;
  const isMiddle = (index: number) => index < numButtonsForArray && index > 0;

  return (
    <Stack direction="column">
      {label && <InputLabel>{label}</InputLabel>}
      <Stack width="100%" direction={direction} gap={0} {...props}>
        {buttons.map((label, index) => (
          <Button
            key={label}
            name={label}
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore - Doesn't matter
            onClick={handleClick}
            data-pressed={currentButton == label}
            px={3}
            py={2}
            flex={1}
            justifyContent="center"
            borderRadius={0}
            borderRight={isLast(index) ? 0 : "1"}
            borderTopLeftRadius={isFirst(index) ? borderRadius : 0}
            borderBottomLeftRadius={isFirst(index) ? borderRadius : 0}
            borderTopRightRadius={isLast(index) ? borderRadius : 0}
            borderBottomRightRadius={isLast(index) ? borderRadius : 0}
          >
            {label}
          </Button>
        ))}
      </Stack>
    </Stack>
  );
};

export default ButtonGroup;
