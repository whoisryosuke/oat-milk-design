/**
 * Script to convert theme objects into CSS variables with light/dark modes
 *
 * This script takes light and dark theme objects and generates a CSS file
 * with light variables as default in :root and dark variables under a
 * prefers-color-scheme: dark media query, also in :root.
 */
import { fstat } from "node:fs";
import { light, dark } from "../src/themes/variables/colors";
import { writeFile } from "node:fs/promises";

type SemanticTokens = Record<
  string,
  Record<string, Record<string, Record<string, string>>>
>;

// Generate CSS variables from theme objects
function generateCSS(
  lightTheme: Record<string, string>,
  darkTheme: Record<string, string>,
): SemanticTokens {
  const tokens = Object.entries(lightTheme).reduce((merge, current) => {
    const [key, lightValue] = current;
    const darkValue = darkTheme[key];

    const colorSplit = key.split("-");
    const colorName = colorSplit.slice(0, -1).join("-");
    const colorIndex = key.at(-1) ?? "0";

    if (!(colorName in merge)) merge[colorName] = {};
    if (!(colorIndex in merge[colorName])) merge[colorName][colorIndex] = {};
    if (!("value" in merge[colorName][colorIndex]))
      merge[colorName][colorIndex]["value"] = {};

    merge[colorName][colorIndex]["value"] = {
      base: lightValue,
      _dark: darkValue,
    };
    return merge;
  }, {} as SemanticTokens);

  return tokens;
}

const runScript = async () => {
  // Generate and output the CSS
  const tokens = generateCSS(light, dark);
  console.log(tokens);

  const fileContents = `export const colors = {
  current: { value: 'currentColor' },
  black: { value: '#000' },
  white: { value: '#fff' },
  transparent: { value: 'rgb(0 0 0 / 0)' },
};
  
export const semanticColors = ${JSON.stringify(tokens, null, 2)};
`;

  const filePath = `src/themes/tokens/colors.ts`;
  await writeFile(filePath, fileContents);
};

runScript();
