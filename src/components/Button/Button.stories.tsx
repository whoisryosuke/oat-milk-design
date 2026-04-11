import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";

import Button from "./Button";
import Stack from "../Stack/Stack";
import { BiGame } from "react-icons/bi";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: "centered",
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ["autodocs"],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {},
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Button",
  },
};

export const Large: Story = {
  args: {
    size: 4,
    children: "Button",
  },
};

export const AllSizes: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem" alignItems="center">
      <Button size={1}>Buy now</Button>
      <Button size={2}>Buy now</Button>
      <Button size={3}>Buy now</Button>
      <Button size={4}>Buy now</Button>
    </Stack>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem">
      <Button variant="solid">Buy now</Button>
      <Button variant="soft">Buy now</Button>
      <Button variant="surface">Buy now</Button>
      <Button variant="outline">Buy now</Button>
      <Button variant="ghost">Buy now</Button>
    </Stack>
  ),
};

export const Colors: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem">
      <Button variant="surface" color="crimson">
        Buy now
      </Button>
      <Button variant="surface" color="green">
        Buy now
      </Button>
      <Button variant="surface" color="orange">
        Buy now
      </Button>
    </Stack>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Button",
  },
};

export const Icon: Story = {
  args: {
    children: (
      <>
        <BiGame size="20px" />
        Icon Button
      </>
    ),
  },
};
