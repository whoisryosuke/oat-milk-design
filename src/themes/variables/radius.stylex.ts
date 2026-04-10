import { defineVars } from "@stylexjs/stylex";
import { uiScale } from "./ui-scale.stylex";

export const radiusFactor = defineVars({
  "--radius-factor": "1",
});
export const radius = defineVars({
  "--oat-radius-1": `calc(3px * ${uiScale["--ui-scale"]} * ${radiusFactor["--radius-factor"]})`,
  //   "--oat-radius-1": "calc(3px * var(--ui-scale) * var(--radius-factor))",
  "--oat-radius-2": "calc(4px * var(--ui-scale) * var(--radius-factor))",
  "--oat-radius-3": "calc(6px * var(--ui-scale) * var(--radius-factor))",
  "--oat-radius-4": "calc(8px * var(--ui-scale) * var(--radius-factor))",
  "--oat-radius-5": "calc(12px * var(--ui-scale) * var(--radius-factor))",
  "--oat-radius-6": "calc(16px * var(--ui-scale) * var(--radius-factor))",
});
