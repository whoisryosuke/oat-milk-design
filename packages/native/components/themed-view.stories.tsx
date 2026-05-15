import type { Meta, StoryObj } from '@storybook/react-native';

import { ThemedView } from './themed-view';
import { ThemedText } from './themed-text';
import { radius, space } from '@whoisryosuke/oat-milk-design-system/src/tokens/spacing';

const meta = {
    title: 'Example/ThemedView',
    component: ThemedView,
    // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
    tags: ['autodocs'],
    argTypes: {
        borderRadius: {
            control: { type: "select" },
            options: Object.keys(radius),
            description: "Border Radius",
            table: {
                defaultValue: { summary: "0" },
            },
        },
        p: {
            control: { type: "select" },
            options: Object.keys(space),
            description: "Padding",
            table: {
                defaultValue: { summary: "0" },
            },
        },
        m: {
            control: { type: "select" },
            options: Object.keys(space),
            description: "Margin",
            table: {
                defaultValue: { summary: "0" },
            },
        },
    }
} satisfies Meta<typeof ThemedView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: <ThemedText>Oat milk</ThemedText>
    },
};

export const Radius: Story = {
    args: {
        borderRadius: 3,
        bg: "blue-7",
        style: {
            width: 100,
            height: 200,
        }
    },
};

export const Padding: Story = {
    args: {
        borderRadius: 3,
        bg: "blue-7",
        p: 6,
        children: <ThemedText>Oat milk</ThemedText>
    },
};

export const Margin: Story = {
    args: {
        borderRadius: 3,
        bg: "blue-7",
        m: 6,
        style: {
            width: 100,
            height: 200,
        }
    },
};

export const BackgroundColor: Story = {
    args: {
        borderRadius: 3,
        bg: "blue-7",
        children: <ThemedText>Oat milk</ThemedText>
    },
};