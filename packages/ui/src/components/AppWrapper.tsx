import { PropsWithChildren } from "react";
import { ThemeOptions } from "../themes";
import { Box } from "@whoisryosuke/oat-milk-styled-system/jsx";

type Props = {
  theme?: ThemeOptions;
  // uiScale?: UIScaleThemes;
};

const AppWrapper = ({ theme, children }: PropsWithChildren<Props>) => {
  return <Box className={theme == "dark" ? "dark" : ""}>{children}</Box>;
};

export default AppWrapper;
