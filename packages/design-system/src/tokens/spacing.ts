// We keep a reflection around since keyof space below is a CSS var (not ramped integer)
export const space = {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 24,
    6: 32,
    7: 40,
    8: 48,
    9: 64,
    10: 96,
    11: 128,
    12: 256,
};
export type SpaceRamp = keyof typeof space;

export const radius = {
    0: 0,
    1: 3,
    2: 4,
    3: 6,
    4: 8,
    5: 12,
    6: 16,
};
export type RadiusRamp = keyof typeof radius;

export const columns = {
    0: "256px",
    1: "288px",
    2: "320px",
    3: "384px",
    4: "448px",
    5: "512px",
    6: "576px",
    7: "672px",
    8: "768px",
    9: "896px",
    10: "1024px",
    11: "1152px",
    12: "1280px",
};
export type ColumnRamp = keyof typeof columns;
