import type { Meta, StoryObj } from "@storybook/react";
import Badge, { sizeStyles } from "./Badge";
import { surfaceVariants } from "../../themes/variants/surface.stylex";
import {
  accentThemes,
  AccentThemes,
} from "../../themes/variables/accent.stylex";
import { Stack } from "@whoisryosuke/oat-milk-styled-system/jsx";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: {
      control: { type: "select" },
      options: Object.keys(sizeStyles),
      description: "Badge size",
      table: {
        defaultValue: { summary: "1" },
      },
    },
    variant: {
      control: { type: "select" },
      options: Object.keys(surfaceVariants) as Array<
        keyof typeof surfaceVariants
      >,
      description: "Surface variant",
      table: {
        defaultValue: { summary: "soft" },
      },
    },
    color: {
      control: { type: "select" },
      options: Object.keys(accentThemes) as Array<keyof typeof accentThemes>,
      description: "Accent theme",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Badge",
  },
};

// All sizes
export const AllSizes: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem" alignItems="center">
      <Badge size={1}>Size 1</Badge>
      <Badge size={2}>Size 2</Badge>
      <Badge size={3}>Size 3</Badge>
    </Stack>
  ),
};

// Variants
export const SoftVariant: Story = {
  args: { variant: "soft", children: "Soft" },
};
export const OutlineVariant: Story = {
  args: { variant: "outline", children: "Hard" },
};
export const AllVariant: Story = {
  render: () => (
    <Stack flexDirection="column" gap="1rem" alignItems="center">
      <Badge variant="soft">Soft</Badge>
      <Badge variant="solid">Solid</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
    </Stack>
  ),
};

// Color variants
export const RedColor: Story = {
  args: { color: "red", children: "Red" },
};
export const GreenColor: Story = {
  args: { color: "green", children: "Green" },
};
