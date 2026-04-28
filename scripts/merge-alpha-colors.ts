import { semanticColors } from "../packages/styled-system/src/tokens/colors";
import fs from "fs/promises";

function transformSemanticColors(
  semanticColors: Record<string, Record<string, Record<string, any>>>,
) {
  const result = {};

  // Get all keys from the object
  const keys = Object.keys(semanticColors);

  // Process each key
  keys.forEach((key) => {
    // Skip if it's an alpha key (ends with -alpha)
    if (key.endsWith("-alpha")) {
      return;
    }

    // Get the base object for this key
    const baseObject = semanticColors[key];

    // Check if there's a corresponding alpha object
    const alphaKey = `${key}-alpha`;
    const alphaObject = semanticColors[alphaKey];

    // Create result object with base values
    result[key] = { ...baseObject };

    // If alpha exists, merge it with prefixed keys
    if (alphaObject) {
      Object.keys(alphaObject).forEach((alphaKey) => {
        const newKey = `alpha-${alphaKey}`;
        result[key][newKey] = alphaObject[alphaKey];
      });
    }
  });

  return result;
}

const transformed = transformSemanticColors(semanticColors);
const output = JSON.stringify(transformed, null, 2);

fs.writeFile("./colors.ts", output, "utf-8");
