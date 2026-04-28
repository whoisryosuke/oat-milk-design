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
    // Size props
    width: { control: "text", description: "Width in CSS units" },
    height: { control: "text", description: "Height in CSS units" },
    minWidth: { control: "text", description: "Minimum width" },
    minHeight: { control: "text", description: "Minimum height" },
    maxWidth: { control: "text", description: "Maximum width" },
    maxHeight: { control: "text", description: "Maximum height" },
    // Positioning props
    position: {
      control: "select",
      options: ["static", "relative", "absolute", "fixed"],
      description: "CSS position",
    },
    top: { control: "text", description: "Top offset" },
    left: { control: "text", description: "Left offset" },
    right: { control: "text", description: "Right offset" },
    bottom: { control: "text", description: "Bottom offset" },
    // Style prop
    style: { control: "object", description: "Custom inline styles" },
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

// Responsive prop stories
export const ResponsiveWidth: Story = {
  args: {
    width: {
      default: "200px",
      sm: "420px",
      md: "640px",
      lg: "860px",
      xl: "1080px",
    },
    children: "Responsive Width",
  },
};
// Removed duplicate Width story and consolidated variants

export const MinWidth: Story = {
  args: { minWidth: "100px", children: "Min Width 100px" },
  name: "Min Width (100 px)",
};
export const MinHeight: Story = {
  args: { minHeight: "80px", children: "Min Height 80px" },
  name: "Min Height (80 px)",
};
export const MaxWidth: Story = {
  args: { maxWidth: "300px", children: "Max Width 300px" },
  name: "Max Width (300 px)",
};
export const MaxHeight: Story = {
  args: { maxHeight: "200px", children: "Max Height 200px" },
  name: "Max Height (200 px)",
};
export const PositionedBox: Story = {
  args: {
    position: "absolute",
    top: "20px",
    left: "30px",
    width: "150px",
    height: "100px",
    children: "Positioned",
  },
  name: "Absolute Position (top/left)",
};
// export const StyledBox: Story = {
//   args: { style: { backgroundColor: "#f0e68c" }, width: "120px", height: "80px", children: "Styled" },
//   name: "Custom Inline Style",
// };

export const ResponsivePaddingShorthand: Story = {
  args: {
    px: {
      default: 1,
      lg: 3,
    },
    children: "Responsive Padding Shorthand",
  },
  name: "Responsive Padding Shorthand",
};

export const ResponsivePaddingShorthandStressTest: Story = {
  args: {
    px: {
      default: 1,
      lg: 3,
    },
    pr: {
      default: 2,
      lg: 4,
    },
    children: "Responsive Padding Shorthand Stress Test",
  },
  name: "Responsive Padding Shorthand Stress Test",
};

export const ResponsiveFlex: Story = {
  args: {
    flex: {
      default: 1,
      lg: 3,
    },
    children: "Responsive Flex",
  },
  name: "Responsive Flex",
};
