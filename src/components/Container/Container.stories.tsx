import type { Meta, StoryObj } from "@storybook/react";
import Container from "./Container";
import Text from "../Text/Text";

const meta: Meta<typeof Container> = {
  title: "Components/Container",
  component: Container,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Simple story with size prop set to 1
export const Simple: Story = {
  args: {
    size: 1,
    children: (
      <div
        style={{
          backgroundColor: "var(--oat-gray-1)",
          padding: "var(--oat-space-4)",
        }}
      >
        <Text>Container content</Text>
      </div>
    ),
  },
};

// Responsive story with default and lg breakpoints
export const Responsive: Story = {
  args: {
    size: { default: 1, lg: 3 },
    children: (
      <div
        style={{
          backgroundColor: "var(--oat-gray-3)",
          padding: "var(--oat-space-4)",
        }}
      >
        <Text>Responsive container</Text>
      </div>
    ),
  },
};
