import React from "react";
import type { Preview } from "@storybook/react";
import AppWrapper from "../src/components/AppWrapper";
import Box from "../src/components/Box/Box";
import LightModeToggleButton from "../src/components/ThemeProvider/LightModeToggleButton";
import * as stylex from "@stylexjs/stylex";
import "../src/themes/variables/variables.css";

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

  globalTypes: {
    theme: {
      name: "Theme",
      description: "Global theme for components",
      defaultValue: "dark",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
    uiScale: {
      name: "UI Scale",
      description: "Adjust the overall scale of the UI",
      defaultValue: 1,
      toolbar: {
        icon: "zoom-in",
        items: [
          { value: "small", title: "Small" },
          { value: "", title: "Normal" },
          { value: "large", title: "Large" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "dark",
  },

  decorators: [
    (Story, context) => (
      <AppWrapper
        theme={context.globals.theme}
        uiScale={context.globals.uiScale}
      >
        <Box {...stylex.props(styles.content)}>
          <Story />
        </Box>
      </AppWrapper>
    ),
  ],
};

export default preview;
