const fs = require("fs/promises");
const path = require("path");

const JSON_PATH = path.join(__dirname, "color-scheme.json"); // <-- change this to your file
const STYLEX_PATH = path.join(__dirname, "tokens.stylex.ts"); // <-- change this to your file

/**
 * Loads a JSON file with Figma modes (aka themes) and variables
 * and converts to StyleX variables (aka CSS vars).
 * Assumes Light and Dark modes. Retains RGBA format.
 *
 * Export JSON using the "Export/Import Variables" plugin by Jan Toman.
 *
 * R4: Uses StyleX "Themes" API
 * @returns tokens.stylex.ts
 */
async function loadAndParse() {
  let data;
  try {
    console.log("loading", JSON_PATH);
    const rawData = await fs.readFile(JSON_PATH, "utf8");
    // console.log("rawData", rawData);
    data = JSON.parse(rawData);

    // console.log("Parsed JSON object:");
    // console.dir(data, { depth: null });
  } catch (err) {
    console.error("Error loading or parsing JSON:", err.message);
    process.exit(1);
  }

  if (!data) return console.error("Script failed early, no JSON");

  const modes = Object.entries(data.modes);
  const variables = data.variables;

  // console.log("modes", modes);
  // console.log("variables", variables);

  const colorThemes = variables.map((variable) => {
    let value = {
      name: variable.name,
      colors: {},
    };
    modes.forEach(([key, modeName]) => {
      value["colors"][modeName] = variable.valuesByMode[key];
    });
    return value;
  });

  // Generate JS objects for each theme
  const colorObjects = modes.map(([key, modeName]) => {
    const content = colorThemes.map((colorThemeVar) => {
      const varName = colorThemeVar.name
        .replace("Colors/", "")
        .replace("/", "-")
        .replace("/", "-")
        .replace(" ", "-")
        .toLowerCase();

      const theme = colorThemeVar.colors[modeName];

      const themeValues = Object.values(theme)
        .map((val) => Math.round(val * 255))
        .join(",");
      const rgba = `rgba(${themeValues})`;

      return `"${varName}": "${rgba}",`;
    });

    const colorModeObj = `export const ${modeName.toLowerCase()} = {
${content.join("\n")}
}`;

    return colorModeObj;
  });

  console.log(colorObjects.join("\n"));

  // console.log("colorThemes", colorThemes);

  // Convert to StyleX
  // export const colors = stylex.defineVars({
  //   primaryText: { default: "black", [DARK]: "white" },
  //   secondaryText: { default: "#333", [DARK]: "#ccc" },
  //   accent: { default: "blue", [DARK]: "lightblue" },
  //   background: { default: "white", [DARK]: "black" },
  //   lineColor: { default: "gray", [DARK]: "lightgray" },
  // });

  const lightVars = colorThemes.map((theme) => {
    const varName = theme.name
      .replace("Colors/", "")
      .replace("/", "-")
      .replace("/", "-")
      .replace(" ", "-")
      .toLowerCase();

    return `"--oat-${varName}": light["${varName}"],`;
  });

  const lightVarsFullDef = `
// Light theme
export const colors = stylex.defineVars({
  ${lightVars.join("\n")}
});`;

  const darkVars = colorThemes.map((theme) => {
    const varName = theme.name
      .replace("Colors/", "")
      .replace("/", "-")
      .replace("/", "-")
      .replace(" ", "-")
      .toLowerCase();

    return `"--oat-${varName}": dark["${varName}"],`;
  });

  const darkVarsFullDef = `export const darkTheme = stylex.createTheme(colors, {
  ${darkVars.join("\n")}
});`;

  const systemVars = colorThemes.map((theme) => {
    const varName = theme.name
      .replace("Colors/", "")
      .replace("/", "-")
      .replace("/", "-")
      .replace(" ", "-")
      .toLowerCase();

    return `"--oat-${varName}": { default: light["${varName}"], [DARK]: dark["${varName}"] },`;
  });

  console.log("systemVars", systemVars);

  const systemVarsFullDef = `export const systemTheme = stylex.createTheme(colors, {
  ${systemVars.join("\n")}
});`;

  const fileContents = `import * as stylex from '@stylexjs/stylex';

${colorObjects.join("\n")}

${lightVarsFullDef}

${darkVarsFullDef}

const DARK = "@media (prefers-color-scheme: dark)";

${systemVarsFullDef}`;

  // Save file
  fs.writeFile(STYLEX_PATH, fileContents, "utf-8");
}

loadAndParse();
