import type { Meta, StoryObj } from "@storybook/react";
import Text from "./Text";

const meta: Meta<typeof Text> = {
  title: "Components/Text",
  component: Text,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#1a1a1a" },
      ],
    },
  },
  argTypes: {
    as: {
      control: "select",
      options: ["p", "label", "h1"],
      description: "Element type to render",
    },
    fontSize: { control: "text", description: "Text size variant" },
    fontWeight: {
      control: "select",
      options: ["bold", "normal"],
      description: "Font weight",
      table: { defaultValue: { summary: "bold" } },
    },
    textAlign: { control: "text", description: "Text alignment" },
    textWrap: { control: "text", description: "Text wrapping" },
    variant: { control: "select", description: "Visual style variant" },
    style: { action: "styleUpdated" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    as: "p",
    children: "This is a paragraph.",
  },
};

export const Heading: Story = {
  args: {
    as: "h1",
    children: "This is a heading.",
  },
};

export const Label: Story = {
  args: {
    as: "label",
    children: "This is a label.",
  },
};

// Default prop values story
export const DefaultProps: Story = {
  args: {
    as: "p",
    fontSize: "16px",
    fontWeight: "bold",
    textAlign: "left",
    textWrap: "normal",
    variant: "p",
    children: "Default prop values.",
  },
};

// Responsive fontWeight story
export const ResponsiveFontWeight: Story = {
  args: {
    as: "p",
    fontWeight: { default: "bold", lg: "normal" },
    variant: "p",
    children: "Responsive font weight.",
  },
};

// Responsive textAlign story
export const ResponsiveTextAlign: Story = {
  args: {
    as: "p",
    textAlign: { default: "left", md: "center" },
    variant: "p",
    children: "Responsive text align.",
  },
};

// Responsive fontSize story
export const ResponsiveFontSize: Story = {
  args: {
    as: "p",
    fontSize: { default: "14px", lg: "18px" },
    variant: "p",
    children: "Responsive font size.",
  },
};

// Responsive textWrap story
export const ResponsiveTextWrap: Story = {
  args: {
    as: "p",
    textWrap: { default: "normal", sm: "wrap" },
    variant: "p",
    children: "Responsive text wrap.",
  },
};

// Responsive fontSize story with design tokens
export const ResponsiveFontSizeToken: Story = {
  args: {
    as: "p",
    fontSize: { default: 4, lg: 5 },
    children: "Responsive text wrap.",
  },
};

// Responsive fontWeight story with design tokens
export const ResponsiveFontWeightToken: Story = {
  args: {
    as: "p",
    fontWeight: { default: "medium", lg: "bold" },
    children: "Responsive text wrap.",
  },
};

// color story with custom
export const ColorCustom: Story = {
  args: {
    as: "p",
    color: "#1900ff",
    children: "Responsive text wrap.",
  },
};

// color story with design tokens
export const ColorToken: Story = {
  args: {
    as: "p",
    color: "teal-4",
    children: "Responsive text wrap.",
  },
};

// color story with design tokens
export const ColorTokenAgain: Story = {
  args: {
    as: "p",
    color: "amber-5",
    children: "Responsive text wrap.",
  },
};
