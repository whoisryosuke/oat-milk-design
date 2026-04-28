import type { Meta, StoryObj } from "@storybook/react";
import Link from "./Link";

const meta: Meta<typeof Link> = {
  title: "Components/Text/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#1a1a1a" },
      ],
    },
  },
  argTypes: {
    as: {
      control: "radio",
      options: ["a", "button"],
      description: "Element type to render",
      table: { defaultValue: { summary: "a" } },
    },
    fontSize: { control: "text", description: "Text size variant" },
    fontWeight: {
      control: "select",
      options: ["bold", "normal"],
      description: "Font weight",
    },
    color: { control: "text", description: "Custom color" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    href: "#",
    children: "This is a link",
  },
};

export const FontSize: Story = {
  args: {
    href: "#",
    fontSize: "12px",
    children: "Small link",
  },
};

export const Bold: Story = {
  args: {
    href: "#",
    fontWeight: "bold",
    children: "Bold link",
  },
};

export const MultipleLinks: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Link href="#">Primary Link</Link>
      <Link href="#">Button Link</Link>
      <Link href="#" fontSize="14px">
        Small Link
      </Link>
      <Link href="#" fontSize="20px">
        Large Link
      </Link>
    </div>
  ),
};
