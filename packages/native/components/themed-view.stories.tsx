import type { Meta, StoryObj } from '@storybook/react-native';

import { ThemedView } from './themed-view';
import { ThemedText } from './themed-text';
import { radius } from '@whoisryosuke/oat-milk-design-system/src/tokens/spacing';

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