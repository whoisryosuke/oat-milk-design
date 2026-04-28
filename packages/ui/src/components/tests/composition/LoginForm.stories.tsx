import type { Meta, StoryObj } from "@storybook/react";

import Input from "../../Input/Input";
import InputLabel from "../../Input/InputLabel";
import Stack from "../../Stack/Stack";
import Button from "../../Button/Button";

const meta = {
  title: "Composition/LoginForm",
  parameters: {
    component: Stack,
    subcomponents: {
      Input,
      InputLabel,
      Button,
    },
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LoginForm: Story = {
  render: () => (
    <Stack flexDirection="column" gap="16px" width="300px">
      <InputLabel>Email</InputLabel>
      <Input placeholder="Enter your email" />
      <InputLabel>Password</InputLabel>
      <Input type="password" placeholder="Enter your password" />
      <Button variant="solid">Log In</Button>
    </Stack>
  ),
};
