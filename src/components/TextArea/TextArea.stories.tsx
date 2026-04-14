import type { Meta, StoryObj } from "@storybook/react";
import TextArea from "./TextArea";

const meta: Meta<typeof TextArea> = {
  title: "Components/TextArea",
  component: TextArea,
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
      options: ["1", "2", "3"],
      description: "Size variant",
      table: { defaultValue: { summary: "2" } },
    },
    variant: {
      control: "select",
      options: ["classic", "surface", "soft"],
      description: "Visual style variant",
      table: { defaultValue: { summary: "surface" } },
    },
    resize: {
      control: "select",
      options: ["none", "vertical", "horizontal", "both"],
      description: "Resize behavior",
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
      ],
      description: "Accent color theme",
    },
    radius: {
      control: "select",
      options: ["none", "small", "medium", "large", "full"],
      description: "Border radius",
    },
    placeholder: {
      control: "text",
      description: "Placeholder text",
    },
    disabled: {
      control: "boolean",
      description: "Disabled state",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Reply to comment…",
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <TextArea size="1" placeholder="Size 1 (small)" />
      <TextArea size="2" placeholder="Size 2 (default)" />
      <TextArea size="3" placeholder="Size 3 (large)" />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <TextArea variant="classic" placeholder="Classic variant" />
      <TextArea variant="surface" placeholder="Surface variant (default)" />
      <TextArea variant="soft" placeholder="Soft variant" />
    </div>
  ),
};

export const ResizeOptions: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <TextArea resize="none" placeholder="No resize" />
      <TextArea resize="vertical" placeholder="Vertical resize only" />
      <TextArea resize="horizontal" placeholder="Horizontal resize only" />
      <TextArea resize="both" placeholder="Both directions resize" />
    </div>
  ),
};

export const RadiusOptions: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <TextArea radius="none" placeholder="No radius" />
      <TextArea radius="small" placeholder="Small radius" />
      <TextArea radius="medium" placeholder="Medium radius" />
      <TextArea radius="large" placeholder="Large radius" />
      <TextArea radius="full" placeholder="Full radius (pill)" />
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <TextArea color="blue" placeholder="Blue accent" />
      <TextArea color="red" placeholder="Red accent" />
      <TextArea color="green" placeholder="Green accent" />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    placeholder: "Disabled textarea",
    disabled: true,
  },
};

export const WithDefaultValue: Story = {
  args: {
    defaultValue: "This is a default value in the textarea.",
  },
};

export const ResponsiveSize: Story = {
  args: {
    size: { default: "1", md: "2", lg: "3" },
    placeholder: "Responsive size (resize window to see changes)",
  },
};
