import type { Meta, StoryObj } from "@storybook/react";
import Box from "./Box";
import {
  marginBottomStyles,
  marginLeftStyles,
  marginRightStyles,
  marginTopStyles,
} from "../../themes/variants/margin.stylex";
import {
  paddingBottomStyles,
  paddingLeftStyles,
  paddingRightStyles,
  paddingTopStyles,
} from "../../themes/variants/padding.stylex";

const meta: Meta<typeof Box> = {
  title: "Layout/Box",
  component: Box,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    ml: {
      control: "select",
      options: Object.keys(marginLeftStyles),
      description: "Margin left",
    },
    mr: {
      control: "select",
      options: Object.keys(marginRightStyles),
      description: "Margin right",
    },
    mt: {
      control: "select",
      options: Object.keys(marginTopStyles),
      description: "Margin top",
    },
    mb: {
      control: "select",
      options: Object.keys(marginBottomStyles),
      description: "Margin bottom",
    },
    pl: {
      control: "select",
      options: Object.keys(paddingLeftStyles),
      description: "Padding left",
    },
    pr: {
      control: "select",
      options: Object.keys(paddingRightStyles),
      description: "Padding right",
    },
    pt: {
      control: "select",
      options: Object.keys(paddingTopStyles),
      description: "Padding top",
    },
    pb: {
      control: "select",
      options: Object.keys(paddingBottomStyles),
      description: "Padding bottom",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: "Box" } };

// Individual prop stories using numeric keys (0-13)
export const MarginLeft: Story = {
  args: { ml: 8, children: "Box" },
  name: "Margin Left (8)",
};
export const MarginRight: Story = {
  args: { mr: 1, children: "Box" },
  name: "Margin Right (1)",
};
export const MarginTop: Story = {
  args: { mt: 3, children: "Box" },
  name: "Margin Top (3)",
};
export const MarginBottom: Story = {
  args: { mb: 2, children: "Box" },
  name: "Margin Bottom (2)",
};

export const PaddingLeft: Story = {
  args: { pl: 8, children: "Box" },
  name: "Padding Left (8)",
};
export const PaddingRight: Story = {
  args: { pr: 1, children: "Box" },
  name: "Padding Right (1)",
};
export const PaddingTop: Story = {
  args: { pt: 3, children: "Box" },
  name: "Padding Top (3)",
};
export const PaddingBottom: Story = {
  args: { pb: 2, children: "Box" },
  name: "Padding Bottom (2)",
};

export const AllVariants: Story = {
  args: {
    ml: 0,
    mr: 1,
    mt: 3,
    mb: 2,
    pl: 0,
    pr: 1,
    pt: 3,
    pb: 2,
    children: "Box",
  },
  name: "All Variants Combined",
};
