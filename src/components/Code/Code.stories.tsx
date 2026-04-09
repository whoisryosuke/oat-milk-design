import type { Meta, StoryObj } from "@storybook/react";
import Code from "./Code";

const meta: Meta<typeof Code> = {
  title: "Components/Code",
  component: Code,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#1a1a1a" },
      ],
    },
  },
  argTypes: {
    size: {
      control: "select",
      options: [0, 1, 2, 3, 4, 5, 6, 7, 8],
      description: "Font size variant",
      table: { defaultValue: { summary: "0" } },
    },
    variant: {
      control: "select",
      options: ["solid", "soft", "outline", "ghost"],
      description: "Visual style variant",
      table: { defaultValue: { summary: "soft" } },
    },
    weight: {
      control: "select",
      options: ["regular", "medium", "bold"],
      description: "Font weight",
    },
    wrap: {
      control: "select",
      options: ["normal", "wrap", "balance"],
      description: "Text wrapping behavior",
    },
    color: {
      control: "select",
      options: [
        "red",
        "crimson",
        "pink",
        "plum",
        "purple",
        "violet",
        "indigo",
        "blue",
        "cyan",
        "teal",
        "green",
        "grass",
        "orange",
        "brown",
        "gray",
        "mauve",
        "slate",
        "sage",
        "olive",
        "sand",
        "bronze",
        "gold",
        "ruby",
        "iris",
        "jade",
      ],
      description: "Color theme variant",
    },
    style: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "const greeting = 'Hello, World!';",
  },
};

export const VariantSolid: Story = {
  args: {
    variant: "solid",
    children: "Solid variant with teal background",
  },
};

export const VariantSoft: Story = {
  args: {
    variant: "soft",
    children: "Soft variant with lighter teal background",
  },
};

export const VariantOutline: Story = {
  args: {
    variant: "outline",
    children: "Outline variant with teal border",
  },
};

export const VariantGhost: Story = {
  args: {
    variant: "ghost",
    children: "Ghost variant with no background",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Code variant="solid">Solid variant</Code>
      <Code variant="soft">Soft variant</Code>
      <Code variant="outline">Outline variant</Code>
      <Code variant="ghost">Ghost variant</Code>
    </div>
  ),
};

export const SizeSmall: Story = {
  args: {
    size: "0",
    children: "Size 0 (smallest)",
  },
};

export const SizeLarge: Story = {
  args: {
    size: "4",
    children: "Size 4",
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Code size="0">Size 0</Code>
      <Code size="1">Size 1</Code>
      <Code size="2">Size 2</Code>
      <Code size="3">Size 3</Code>
      <Code size="4">Size 4</Code>
      <Code size="5">Size 5</Code>
      <Code size="6">Size 6</Code>
      <Code size="7">Size 7</Code>
      <Code size="8">Size 8</Code>
    </div>
  ),
};

export const FontWeightMedium: Story = {
  args: {
    weight: "medium",
    children: "Medium weight code text",
  },
};

export const FontWeightBold: Story = {
  args: {
    weight: "bold",
    children: "Bold weight code text",
  },
};

export const ResponsiveFontWeight: Story = {
  args: {
    weight: { default: "medium", lg: "bold" },
    children:
      "Responsive font weight (medium on mobile, bold on large screens)",
  },
};

export const TextWrapNormal: Story = {
  args: {
    wrap: "normal",
    children:
      "Normal wrapping behavior. Long lines of code will wrap at the container boundary when they exceed available space.",
  },
};

export const TextWrapBalance: Story = {
  args: {
    wrap: "balance",
    children: "Balanced text wrapping for better visual appearance.",
  },
};

export const ResponsiveTextWrap: Story = {
  args: {
    wrap: { default: "normal", sm: "balance" },
    children:
      "Responsive text wrap (normal on mobile, balanced on small screens and up).",
  },
};

export const CustomStyle: Story = {
  args: {
    style: {
      fontSize: "1.25rem",
      fontStyle: "italic",
    },
    children: "Code with custom inline styles",
  },
};

export const ColorTeal: Story = {
  args: {
    color: "teal",
    children: "Teal colored code",
  },
};

export const ColorRed: Story = {
  args: {
    color: "red",
    children: "Red colored code",
  },
};

export const AllColors: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Code color="red">Red</Code>
      <Code color="crimson">Crimson</Code>
      <Code color="pink">Pink</Code>
      <Code color="plum">Plum</Code>
      <Code color="purple">Purple</Code>
      <Code color="violet">Violet</Code>
      <Code color="indigo">Indigo</Code>
      <Code color="blue">Blue</Code>
      <Code color="cyan">Cyan</Code>
      <Code color="teal">Teal</Code>
      <Code color="green">Green</Code>
      <Code color="grass">Grass</Code>
      <Code color="orange">Orange</Code>
      <Code color="brown">Brown</Code>
      <Code color="gray">Gray</Code>
      <Code color="mauve">Mauve</Code>
      <Code color="slate">Slate</Code>
      <Code color="sage">Sage</Code>
      <Code color="olive">Olive</Code>
      <Code color="sand">Sand</Code>
      <Code color="bronze">Bronze</Code>
      <Code color="gold">Gold</Code>
      <Code color="ruby">Ruby</Code>
      <Code color="iris">Iris</Code>
      <Code color="jade">Jade</Code>
    </div>
  ),
};
