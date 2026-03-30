import { PropsWithChildren } from "react";
import ThemeProvider from "./ThemeProvider/ThemeProvider";
import ThemeProviderR2 from "./ThemeProvider/ThemeProviderR2";

type Props = {};

const AppWrapper = ({ children }: PropsWithChildren<Props>) => {
  return (
    <ThemeProvider>
      <ThemeProviderR2>{children}</ThemeProviderR2>
    </ThemeProvider>
  );
};

export default AppWrapper;
