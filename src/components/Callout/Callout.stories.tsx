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
  render: (props) => (
    <Callout.Container {...props} style={{ maxWidth: "420px" }}>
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

export const VariantSoft: Story = {
  args: { variant: "soft" },
  render: (props) => (
    <Callout.Container {...props} variant="soft">
      <Callout.Icon>
        <BiInfoCircle size={16} />
      </Callout.Icon>
      <Callout.Text>Soft variant example</Callout.Text>
    </Callout.Container>
  ),
};

export const VariantSurface: Story = {
  args: { variant: "surface" },
  render: (props) => (
    <Callout.Container variant="surface" {...props}>
      <Callout.Icon>
        <BiInfoCircle size={16} />
      </Callout.Icon>
      <Callout.Text>Surface variant example</Callout.Text>
    </Callout.Container>
  ),
};

export const VariantOutline: Story = {
  args: { variant: "outline" },
  render: (props) => (
    <Callout.Container variant="outline" {...props}>
      <Callout.Icon>
        <BiInfoCircle size={16} />
      </Callout.Icon>
      <Callout.Text>Outline variant example</Callout.Text>
    </Callout.Container>
  ),
};

export const Size1: Story = {
  args: { size: 1 },
  render: (props) => (
    <Callout.Container size={1} {...props}>
      <Callout.Icon>
        <BiInfoCircle size={16} />
      </Callout.Icon>
      <Callout.Text>Size 1 example</Callout.Text>
    </Callout.Container>
  ),
};

export const Size3: Story = {
  args: { size: 3 },
  render: (props) => (
    <Callout.Container size={3} {...props}>
      <Callout.Icon>
        <BiInfoCircle size={16} />
      </Callout.Icon>
      <Callout.Text>Size 3 example</Callout.Text>
    </Callout.Container>
  ),
};

export const ColorPrimary: Story = {
  render: (props) => (
    <Callout.Container color="blue" {...props}>
      <Callout.Icon>
        <BiInfoCircle size={16} />
      </Callout.Icon>
      <Callout.Text>Primary color example</Callout.Text>
    </Callout.Container>
  ),
};

export const ColorSecondary: Story = {
  render: (props) => (
    <Callout.Container color="indigo" {...props}>
      <Callout.Icon>
        <BiInfoCircle size={16} />
      </Callout.Icon>
      <Callout.Text>Secondary color example</Callout.Text>
    </Callout.Container>
  ),
};
