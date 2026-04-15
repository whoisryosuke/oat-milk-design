import { props } from "@stylexjs/stylex";
import { useThemeStore } from "../../store/app";
import { darkTheme, lightTheme } from "../../themes/variables/colors.stylex";
import { ThemeOptions } from "../../themes";
import { CSSProperties } from "react";
import {
  UIScaleThemes,
  uiScaleThemes,
} from "../../themes/variables/ui-scale.stylex";

/* eslint-disable-next-line */
export interface ThemeProviderProps {
  theme?: ThemeOptions;
  uiScale?: UIScaleThemes;
}

export function ThemeProviderR2({
  theme: userTheme,
  uiScale,
  children,
}: React.PropsWithChildren<ThemeProviderProps>) {
  const { theme: storeTheme } = useThemeStore();
  const theme = userTheme ?? storeTheme;
  const uiScaleTheme =
    uiScale && uiScale in uiScaleThemes ? uiScaleThemes[uiScale] : undefined;
  const sx = props(
    theme == "dark" && darkTheme,
    theme == "light" && lightTheme,
    uiScaleTheme,
  );

  return (
    <div className={sx.className} style={sx.style}>
      {children}
    </div>
  );
}

ThemeProviderR2.defaultProps = {};

export default ThemeProviderR2;
