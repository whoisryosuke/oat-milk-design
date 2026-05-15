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
    1: 12,
    2: 14,
    3: 16,
    4: 20,
    5: 24,
    6: 32,
    7: 48,
    8: 64,
    9: 96,
};
export type FontSizeRamp = keyof typeof fontSizes;


export const textStyles = {
    billboard: {
        fontSize: fontSizes[9],
        fontWeight: fontWeights.bold,
        lineHeight: 1 * fontSizes[9],
    },
    title: {
        fontSize: fontSizes[8],
        fontWeight: fontWeights.bold,
        lineHeight: 1 * fontSizes[8],
    },
    h1: {
        fontSize: fontSizes[7],
        fontWeight: fontWeights.bold,
        lineHeight: 1 * fontSizes[7],
    },
    h2: {
        fontSize: fontSizes[6],
        fontWeight: fontWeights.bold,
        lineHeight: 1 * fontSizes[6],
    },
    h3: {
        fontSize: fontSizes[5],
        fontWeight: fontWeights.bold,
        lineHeight: 1 * fontSizes[5],
    },
    h4: {
        fontSize: fontSizes[4],
        fontWeight: fontWeights.bold,
        lineHeight: 1 * fontSizes[4],
    },
    h5: {
        fontSize: fontSizes[3],
        fontWeight: fontWeights.bold,
        lineHeight: 1 * fontSizes[3],
    },
    h6: {
        fontSize: fontSizes[2],
        fontWeight: fontWeights.bold,
        lineHeight: 1 * fontSizes[2],
    },
    p: {
        fontSize: fontSizes[2],
        lineHeight: 1.5 * fontSizes[2],
    },
    label: {
        fontSize: fontSizes[1],
        lineHeight: 1.5 * fontSizes[1],
    },
};
export type TextStyleKeys = keyof typeof textStyles;
