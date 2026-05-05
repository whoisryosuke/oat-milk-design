import type { Meta, StoryObj } from "@storybook/react";
import Textarea from "./TextArea";
import { surfaceVariants } from "../../themes/variants/surface.stylex";
import { Stack } from "@whoisryosuke/oat-milk-styled-system/jsx";

const meta: Meta<typeof Textarea> = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Textarea",
  },
};

// All sizes in one story
export const AllSizes: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem" alignItems="center">
      {[1, 2, 3].map((size) => (
        <Textarea key={size} size={size as any} placeholder={`Size ${size}`} />
      ))}
    </Stack>
  ),
};

// All variants in one story
export const AllVariants: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem" alignItems="center">
      {Object.keys(surfaceVariants).map((variant) => (
        <Textarea
          key={variant}
          color="blue"
          variant={variant as any}
          placeholder={`Variant ${variant}`}
        />
      ))}
    </Stack>
  ),
};

// Few color options in one story
export const ColorOptions: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem" alignItems="center">
      {["gray", "red", "blue"].map((color) => (
        <Textarea
          key={color}
          color={color as any}
          placeholder={`Color ${color}`}
        />
      ))}
    </Stack>
  ),
};
