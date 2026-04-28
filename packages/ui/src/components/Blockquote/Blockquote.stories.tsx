import type { Meta, StoryObj } from "@storybook/react";
import Blockquote from "./Blockquote";

const meta: Meta<typeof Blockquote> = {
  title: "Components/Blockquote",
  component: Blockquote,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#1a1a1a" },
      ],
    },
  },
  argTypes: {
    size: {
      control: "select",
      options: [1, 2, 3, 4, 5, 6, 7, 8],
      description: "Size variant (0 = small, 1 = larger)",
      table: { defaultValue: { summary: "0" } },
    },
    weight: {
      control: "select",
      options: ["medium", "bold"],
      description: "Font weight",
      table: { defaultValue: { summary: "medium" } },
    },
    wrap: {
      control: "select",
      options: ["normal", "wrap", "balance"],
      description: "Text wrapping behavior",
    },
    color: {
      control: "text",
      description: "Text color (color token or custom hex)",
    },
    style: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "This is a blockquote with default settings.",
  },
};

export const SizeSmall: Story = {
  args: {
    size: "1",
    children: "Small blockquote with smaller border indentation.",
  },
};

export const SizeLarge: Story = {
  args: {
    size: "2",
    children: "Large blockquote with larger border indentation.",
  },
};

export const FontWeightMedium: Story = {
  args: {
    weight: "medium",
    children: "Blockquote with medium font weight.",
  },
};

export const FontWeightBold: Story = {
  args: {
    weight: "bold",
    children: "Blockquote with bold font weight.",
  },
};

export const ResponsiveFontWeight: Story = {
  args: {
    weight: { default: "medium", lg: "bold" },
    children: "Blockquote with responsive font weight.",
  },
};

export const TextWrapNormal: Story = {
  args: {
    wrap: "normal",
    children:
      "Blockquote with normal text wrapping behavior. Long text will wrap normally at the container boundary.",
  },
};

export const TextWrapBalance: Story = {
  args: {
    wrap: "balance",
    children: "Blockquote with balanced text wrapping.",
  },
};

export const ResponsiveTextWrap: Story = {
  args: {
    wrap: { default: "normal", sm: "balance" },
    children: "Blockquote with responsive text wrap.",
  },
};

export const ColorWithToken: Story = {
  args: {
    color: "teal-4",
    children: "Blockquote with color token (teal-4).",
  },
};

export const ColorAmber: Story = {
  args: {
    color: "amber-5",
    children: "Blockquote with amber color token.",
  },
};

export const ColorWithCustomHex: Story = {
  args: {
    color: "#ff6b6b",
    children: "Blockquote with custom hex color.",
  },
};

export const CustomStyle: Story = {
  args: {
    style: {
      fontSize: "1.5rem",
      fontStyle: "italic",
    },
    children: "Blockquote with custom inline styles.",
  },
};

export const AllSizes: Story = {
  args: {
    children: "Default size (1)",
  },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Blockquote size={"1"}>Size 1 (small)</Blockquote>
      <Blockquote size={"2"}>Size 2 (large)</Blockquote>
      <Blockquote size={"3"}>Size 3 (large)</Blockquote>
      <Blockquote size={"4"}>Size 4 (large)</Blockquote>
      <Blockquote size={"5"}>Size 5 (large)</Blockquote>
      <Blockquote size={"6"}>Size 6 (large)</Blockquote>
      <Blockquote size={"7"}>Size 7 (large)</Blockquote>
      <Blockquote size={"8"}>Size 8 (large)</Blockquote>
    </div>
  ),
};
