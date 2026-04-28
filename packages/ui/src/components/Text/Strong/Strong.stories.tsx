import type { Meta, StoryObj } from "@storybook/react";
import Strong from "./Strong";

const meta: Meta<typeof Strong> = {
  title: "Text/Strong",
  component: Strong,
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
    children: "This is a strong text example.",
  },
};

export const Truncated: Story = {
  args: {
    truncate: true,
    children:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus imperdiet.",
  },
};
