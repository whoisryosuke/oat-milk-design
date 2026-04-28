import type { Meta, StoryObj } from "@storybook/react";

import Test from "./Test";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: "Example/Test",
  component: Test,
  //   subcomponents: [Box, Text],
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: "centered",
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ["autodocs"],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {},
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Value: Story = {
  args: {
    variant: "gray",
  },
};

export const Color: Story = {
  args: {
    variant: "violet",
  },
};
