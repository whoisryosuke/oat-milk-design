import React from "react";
import type { Preview } from "@storybook/react";
import AppWrapper from "../src/components/AppWrapper";
import LightModeToggleButton from "../src/components/ThemeProvider/LightModeToggleButton";
import "../src/index.css";
import { css } from "@whoisryosuke/oat-milk-styled-system/css";
import { Box } from "@whoisryosuke/oat-milk-styled-system/jsx";
import { semanticColors } from "../../styled-system/src/tokens/colors";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    backgrounds: {
      options: {
        // 👇 Default options
        dark: { name: "Dark", value: semanticColors.gray["1"].value._dark },
        light: { name: "Light", value: semanticColors.gray["1"].value.base },
      },
    },
  },

  globalTypes: {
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
    backgrounds: "dark",
  },

  decorators: [
    (Story, context) => {
      return (
        <AppWrapper
          theme={context.globals.backgrounds.value}
          // uiScale={context.globals.uiScale}
        >
          <Box
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "auto",
              position: "absolute",
              inset: 0,
            }}
          >
            <Story />
          </Box>
        </AppWrapper>
      );
    },
  ],
};

export default preview;
