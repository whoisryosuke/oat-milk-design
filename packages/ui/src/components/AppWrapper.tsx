import { PropsWithChildren } from "react";
import { ThemeOptions } from "../themes";

type Props = {
  theme?: ThemeOptions;
  // uiScale?: UIScaleThemes;
};

const AppWrapper = ({ theme, children }: PropsWithChildren<Props>) => {
  return <div className={theme == "dark" ? "dark" : ""}>{children}</div>;
};

export default AppWrapper;
