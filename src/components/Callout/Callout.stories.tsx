import type { Meta, StoryObj } from "@storybook/react";

import Callout from "./Callout";
import { BiInfoCircle } from "react-icons/bi";

const meta = {
  title: "Components/Callout",
  component: Callout.Container,
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof Callout.Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Callout.Container>
      <Callout.Icon>
        <BiInfoCircle size={16} />
      </Callout.Icon>
      <Callout.Text>
        Like the sands of the hourglass, so are the days of our lives. All we
        are is dust in the wind, dude.
      </Callout.Text>
    </Callout.Container>
  ),
};
