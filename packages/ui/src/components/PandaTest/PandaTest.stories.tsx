import type { Meta, StoryObj } from "@storybook/react";
import PandaTest from "./PandaTest";
import Text from "../Text/Text";

const meta: Meta<typeof PandaTest> = {
  title: "Components/PandaTest",
  component: PandaTest,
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
  },
};
