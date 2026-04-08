import "@testing-library/jest-dom";
import React from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { ThemeProvider } from "./components/ThemeProvider/ThemeProvider";
import { useThemeStore } from "./store/app";

vi.mock("./store/app", () => ({
  useThemeStore: vi.fn(() => ({
    theme: "dark",
    colorMode: "cyan",
  })),
}));

const AllProviders = ({ children }: { children: React.ReactNode }) => {
  useThemeStore();
  return <ThemeProvider>{children}</ThemeProvider>;
};

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, "wrapper">,
) => render(ui, { wrapper: AllProviders, ...options });

export * from "@testing-library/react";
export { customRender as render };
