import { PropsWithChildren } from "react";
import ThemeProvider from "./ThemeProvider/ThemeProvider";
import ThemeProviderR2 from "./ThemeProvider/ThemeProviderR2";
import { ThemeOptions } from "../themes";
import { UIScaleThemes } from "../themes/variables/ui-scale.stylex";

type Props = {
  theme?: ThemeOptions;
  uiScale?: UIScaleThemes;
};

const AppWrapper = ({ theme, uiScale, children }: PropsWithChildren<Props>) => {
  return (
    <ThemeProvider>
      <ThemeProviderR2 theme={theme} uiScale={uiScale}>
        <div className={theme == "dark" ? "dark" : ""}>{children}</div>
      </ThemeProviderR2>
    </ThemeProvider>
  );
};

export default AppWrapper;
