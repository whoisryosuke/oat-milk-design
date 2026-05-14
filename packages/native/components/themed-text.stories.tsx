import type { Meta, StoryObj } from '@storybook/react-native';

import { ThemedView } from './themed-view';
import { ThemedText } from './themed-text';
import { light } from '@whoisryosuke/oat-milk-design-system';

const meta = {
    title: 'Example/ThemedText',
    component: ThemedText,
    // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
    tags: ['autodocs'],
    argTypes: {
        color: {
            control: { type: "select" },
            options: Object.keys(light),
            description: "Colors",
            table: {
                defaultValue: { summary: "blue-4" },
            },
        },
    },
} satisfies Meta<typeof ThemedText>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: "Oat milk"
    },
};

export const Color: Story = {
    args: {
        children: "Blue oat milk",
        color: "blue-7"
    },
};