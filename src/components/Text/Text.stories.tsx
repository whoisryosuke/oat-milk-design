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
    fontSize: { control: "radio", description: "Text size variant" },
    variant: { control: "select", description: "Visual style variant" },
    style: { action: "styleUpdated" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    as: "p",
    variant: "p",
    children: "This is a paragraph.",
  },
};

export const Heading: Story = {
  args: {
    as: "h1",
    variant: "h1",
    children: "This is a heading.",
  },
};

export const Label: Story = {
  args: {
    as: "label",
    variant: "label",
    children: "This is a label.",
  },
};
