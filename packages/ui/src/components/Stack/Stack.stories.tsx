import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Stack from "./Stack";
import Box from "../Box/Box";

const meta = {
  component: Stack,
  argTypes: {
    gap: {
      control: "select",
      options: [0, 1, 2, 3, 4, 5],
    },
    style: {
      control: false,
    },
  },
} satisfies Meta<typeof Stack>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Horizontal = {
  args: {
    gap: 2,
    children: (
      <>
        <Box>Item 1</Box>
        <Box>Item 2</Box>
        <Box>Item 3</Box>
      </>
    ),
  },
} satisfies Story;

export const Vertical = {
  args: {
    flexDirection: "column",
    gap: 2,
    children: (
      <>
        <Box>Item 1</Box>
        <Box>Item 2</Box>
        <Box>Item 3</Box>
      </>
    ),
  },
} satisfies Story;

export const Centered = {
  args: {
    flex: 1,
    justifyContent: "center",
    gap: 2,
    children: (
      <>
        <Box>Item 1</Box>
        <Box>Item 2</Box>
        <Box>Item 3</Box>
      </>
    ),
  },
} satisfies Story;

export const Wrapped = {
  args: {
    width: "100px",
    flexWrap: "wrap",
    gap: 2,
    children: (
      <>
        <Box width="100px">Item 1</Box>
        <Box width="100px">Item 2</Box>
        <Box width="100px">Item 3</Box>
      </>
    ),
  },
} satisfies Story;

export const GapVariants = {
  args: {
    gap: 4,
    children: (
      <>
        <Box>Item 1</Box>
        <Box>Item 2</Box>
        <Box>Item 3</Box>
      </>
    ),
  },
} satisfies Story;
