import React from "react";
import type { Preview } from "@storybook/react";
import AppWrapper from "../src/components/AppWrapper";
import Box from "../src/components/Box/Box";
import LightModeToggleButton from "../src/components/ThemeProvider/LightModeToggleButton";
import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  toggle: {
    position: "absolute",
    right: 0,
    top: 0,
    zIndex: 710,
  },
  content: {
    backgroundColor: "var(--oat-mauve-1)",
    color: "var(--oat-mauve-12)",
    position: "absolute",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    inset: 0,
  },
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },

  decorators: [
    (Story) => (
      <AppWrapper>
        <Box {...stylex.props(styles.toggle)}>
          <LightModeToggleButton />
        </Box>
        {/* 👇 Decorators in Storybook also accept a function. Replace <Story/> with Story() to enable it  */}
        <Box {...stylex.props(styles.content)}>
          <Story />
        </Box>
      </AppWrapper>
    ),
  ],
};

export default preview;
