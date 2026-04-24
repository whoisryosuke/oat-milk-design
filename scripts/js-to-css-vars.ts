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

// Generate CSS variables from theme objects
function generateCSS(
  lightTheme: Record<string, string>,
  darkTheme: Record<string, string>,
): string {
  // Convert keys to CSS variable names (prepend --oat-)
  const lightVars = Object.entries(lightTheme)
    .map(([key, value]) => `    --oat-${key}: ${value};`)
    .join("\n");

  const darkVars = Object.entries(darkTheme)
    .map(([key, value]) => `      --oat-${key}: ${value};`)
    .join("\n");

  // Generate the CSS with layers
  return `/* Generated CSS variables with light/dark themes */
  
@layer tokens {
  :root {
    /* Light theme variables (default) */
${lightVars}
  }

  @media (prefers-color-scheme: dark) {
    :root {
      /* Dark theme variables */
      ${darkVars}
    }
  }
}
`;
}

const runScript = async () => {
  // Generate and output the CSS
  const cssOutput = generateCSS(light, dark);
  console.log(cssOutput);

  const filePath = `src/themes/variables/colors.css`;
  await writeFile(filePath, cssOutput);
};

runScript();
