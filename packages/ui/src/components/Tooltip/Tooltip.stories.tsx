import type { Meta, StoryObj } from "@storybook/react";
import Tooltip from "./Tooltip";
import Text from "../Text/Text";
import { surfaceVariants } from "../../themes/variants/surface.stylex";
import { Stack } from "@whoisryosuke/oat-milk-styled-system/jsx";

const meta: Meta<typeof Tooltip.Popup> = {
  title: "Components/Tooltip",
  component: Tooltip.Popup,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Tooltip.Popup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem" alignItems="center">
      <Tooltip.Trigger target="example">Popup!</Tooltip.Trigger>
      <Tooltip.Popup id="example">
        <Text>What's up</Text>
      </Tooltip.Popup>
    </Stack>
  ),
};
