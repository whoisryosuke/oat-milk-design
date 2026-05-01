import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";

import Button, { ButtonProps } from "./Button";
import { BiGame } from "react-icons/bi";
import { Stack } from "@whoisryosuke/oat-milk-styled-system/jsx";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: { onClick: fn() },
} satisfies Meta<ButtonProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Button",
  },
};

export const Large: Story = {
  args: {
    size: "4",
    children: "Button",
  },
};

export const AllSizes: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem" alignItems="center">
      <Button size={"1"}>Buy now</Button>
      <Button size={"2"}>Buy now</Button>
      <Button size={"3"}>Buy now</Button>
      <Button size={"4"}>Buy now</Button>
    </Stack>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem">
      <Button surface="solid" colorPalette="blue">
        Buy now
      </Button>
      <Button surface="soft" colorPalette="blue">
        Buy now
      </Button>
      <Button surface="surface" colorPalette="blue">
        Buy now
      </Button>
      <Button surface="outline" colorPalette="blue">
        Buy now
      </Button>
      <Button surface="ghost" colorPalette="blue">
        Buy now
      </Button>
    </Stack>
  ),
};

export const TextColors: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem">
      <Button surface="surface" color="crimson">
        Buy now
      </Button>
      <Button surface="surface" color="green">
        Buy now
      </Button>
      <Button surface="surface" color="orange">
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
