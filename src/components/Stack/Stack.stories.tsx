import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Stack from "./Stack";
import Box from "../Box/Box";

const meta = {
  component: Stack,
  argTypes: {
    centered: {
      control: "boolean",
    },
    wrap: {
      control: "boolean",
    },
    vertical: {
      control: "boolean",
    },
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
    centered: false,
    wrap: false,
    vertical: false,
    gap: 2,
    children: (
      <>
        <Box label="Item 1" />
        <Box label="Item 2" />
        <Box label="Item 3" />
      </>
    ),
  },
} satisfies Story;

export const Vertical = {
  args: {
    centered: false,
    wrap: false,
    vertical: true,
    gap: 2,
    children: (
      <>
        <Box label="Item 1" />
        <Box label="Item 2" />
        <Box label="Item 3" />
      </>
    ),
  },
} satisfies Story;

export const Centered = {
  args: {
    centered: true,
    wrap: false,
    vertical: false,
    gap: 2,
    children: (
      <>
        <Box label="Item 1" />
        <Box label="Item 2" />
      </>
    ),
  },
} satisfies Story;

export const Wrapped = {
  args: {
    centered: false,
    wrap: true,
    vertical: false,
    gap: 2,
    children: (
      <>
        <Box label="Item 1" />
        <Box label="Item 2" />
        <Box label="Item 3" />
        <Box label="Item 4" />
        <Box label="Item 5" />
      </>
    ),
  },
} satisfies Story;

export const GapVariants = {
  args: {
    centered: false,
    wrap: false,
    vertical: false,
    gap: 4,
    children: (
      <>
        <Box label="Item 1" />
        <Box label="Item 2" />
        <Box label="Item 3" />
      </>
    ),
  },
} satisfies Story;
