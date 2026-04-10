import { PropsWithChildren } from "react";
import ThemeProvider from "./ThemeProvider/ThemeProvider";
import ThemeProviderR2 from "./ThemeProvider/ThemeProviderR2";
import { ThemeOptions } from "../themes";

type Props = {
  theme?: ThemeOptions;
};

const AppWrapper = ({ theme, children }: PropsWithChildren<Props>) => {
  return (
    <ThemeProvider>
      <ThemeProviderR2 theme={theme}>{children}</ThemeProviderR2>
    </ThemeProvider>
  );
};

export default AppWrapper;
