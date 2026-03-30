import { props } from "@stylexjs/stylex";
import { useThemeStore } from "../../store/app";
import { ThemeOptions } from "@/themes/index";
import { darkTheme } from "@/themes/variables/colors.stylex";

/* eslint-disable-next-line */
export interface ThemeProviderProps {
  theme?: ThemeOptions;
}

export function ThemeProviderR2({
  theme: userTheme,
  children,
}: React.PropsWithChildren<ThemeProviderProps>) {
  const { theme: storeTheme } = useThemeStore();
  const theme = userTheme ?? storeTheme;

  return <div {...props(theme == "dark" && darkTheme)}>{children}</div>;
}

ThemeProviderR2.defaultProps = {};

export default ThemeProviderR2;
