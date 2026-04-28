import type { Meta, StoryObj } from "@storybook/react";
import Badge from "./Badge";
import { surfaceVariants } from "../../themes/variants/surface.stylex";

import { Stack } from "@whoisryosuke/oat-milk-styled-system/jsx";
import { surfaceInteractiveVariants } from "../../../../styled-system/src/variants/surface";
import badgeRecipe from "../../../../styled-system/src/recipes/badge.recipe";
import {
  colors,
  semanticColors,
} from "../../../../styled-system/src/tokens/colors";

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
      options: Object.keys(badgeRecipe.variants.size),
      description: "Badge size",
      table: {
        defaultValue: { summary: "1" },
      },
    },
    surface: {
      control: { type: "select" },
      options: Object.keys(surfaceInteractiveVariants) as Array<
        keyof typeof surfaceVariants
      >,
      description: "Surface variant",
      table: {
        defaultValue: { summary: "soft" },
      },
    },
    // color: {
    //   control: { type: "select" },
    //   options: Object.keys(semanticColors).reduce((merge, prev) => {
    //     const colorSlots = new Array(12)
    //       .fill(0)
    //       .map((_, index) => `${prev}.${index + 1}`);
    //     return [...merge, ...colorSlots];
    //   }, []),
    //   description: "Accent theme",
    // },
    colorPalette: {
      control: { type: "select" },
      options: Object.keys(semanticColors),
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
      <Badge size={"1"}>Size 1</Badge>
      <Badge size={"2"}>Size 2</Badge>
      <Badge size={"3"}>Size 3</Badge>
    </Stack>
  ),
};

// Variants
export const SoftVariant: Story = {
  args: { surface: "soft", children: "Soft" },
};
export const OutlineVariant: Story = {
  args: { surface: "outline", children: "Hard" },
};
export const AllVariant: Story = {
  render: (args) => (
    <Stack flexDirection="column" gap="1rem" alignItems="center">
      <Badge {...args} surface="soft">
        Soft
      </Badge>
      <Badge {...args} surface="solid">
        Solid
      </Badge>
      <Badge {...args} surface="outline">
        Outline
      </Badge>
      <Badge {...args} surface="ghost">
        Ghost
      </Badge>
    </Stack>
  ),
};

// Color variants
export const RedColor: Story = {
  args: { colorPalette: "red", surface: "solid", children: "Red" },
};
export const GreenColor: Story = {
  args: { colorPalette: "green", children: "Green" },
};
