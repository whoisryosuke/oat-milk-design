import type { Meta, StoryObj } from "@storybook/react";
import Em from "./Em";

const meta: Meta<typeof Em> = {
  title: "Text/Em",
  component: Em,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    truncate: {
      control: "boolean",
      description: "Truncate long text with ellipsis.",
    },
    className: { control: "text", description: "Custom CSS class" },
    style: { control: "object", description: "Inline styles" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "This is an emphasized text example.",
  },
};

export const Truncated: Story = {
  args: {
    truncate: true,
    children:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus imperdiet.",
  },
};
