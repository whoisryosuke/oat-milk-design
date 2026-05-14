export const fonts = {
    body: `'IBM Plex Mono', 'Inter Tight', Helvetiva Neue, Helvetica, Arial, sans-serif`,
    heading: `'IBM Plex Mono', 'Hubot Sans', Montserrat, Helvetica, Arial, sans-serif`,
    monospace: "'IBM Plex Mono', 'Roboto Mono', Menlo, monospace",
};
export type FontKeys = keyof typeof fonts;

export const fontWeights = {
    medium: 400,
    bold: 700,
};
export type FontWeightKeys = keyof typeof fontWeights;

export const fontSizes = {
    0: 12,
    1: 14,
    2: 16,
    3: 20,
    4: 24,
    5: 32,
    6: 48,
    7: 64,
    8: 96,
};
export type FontSizeRamp = keyof typeof fontSizes;

