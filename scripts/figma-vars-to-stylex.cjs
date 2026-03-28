const fs = require("fs/promises");
const path = require("path");

const JSON_PATH = path.join(__dirname, "color-scheme.json"); // <-- change this to your file
const STYLEX_PATH = path.join(__dirname, "tokens.stylex.ts"); // <-- change this to your file

/**
 * Loads a JSON file with Figma modes (aka themes) and variables
 * and converts to StyleX variables (aka CSS vars).
 * Assumes Light and Dark modes. Retains RGBA format.
 * @returns tokens.stylex.ts
 */
async function loadAndParse() {
  let data;
  try {
    console.log("loading", JSON_PATH);
    const rawData = await fs.readFile(JSON_PATH, "utf8");
    console.log("rawData", rawData);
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

  // console.log("colorThemes", colorThemes);

  // Convert to StyleX
  // export const colors = stylex.defineVars({
  //   primaryText: { default: "black", [DARK]: "white" },
  //   secondaryText: { default: "#333", [DARK]: "#ccc" },
  //   accent: { default: "blue", [DARK]: "lightblue" },
  //   background: { default: "white", [DARK]: "black" },
  //   lineColor: { default: "gray", [DARK]: "lightgray" },
  // });

  const styleXVarsDefs = colorThemes.map((theme) => {
    const varName = theme.name
      .replace("Colors/", "")
      .replace("/", "-")
      .replace(" ", "-")
      .toLowerCase();

    const lightRaw = theme.colors.Light;
    const darkRaw = theme.colors.Dark;

    const lightVals = Object.values(lightRaw)
      .map((val) => Math.round(val * 255))
      .join(",");
    const light = `rgba(${lightVals})`;

    const darkVals = Object.values(darkRaw)
      .map((val) => Math.round(val * 255))
      .join(",");
    const dark = `rgba(${darkVals})`;

    return `"${varName}": { default: "${light}", [DARK]: "${dark}" },`;
  });

  console.log("styleXVarsDefs", styleXVarsDefs);

  const styleXFullDef = `export const colors = stylex.defineVars({
${styleXVarsDefs.join("\n")}
});`;

  // Save file
  fs.writeFile(STYLEX_PATH, styleXFullDef, "utf-8");
}

loadAndParse();
