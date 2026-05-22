import { StyleSheet } from 'react-native-unistyles'

const lightTheme = {
    colors: {
        background: '#FCFAF8',
        foreground: '#EDEAE6',
        typography: '#1B140C',
        dimmed: '#ECE8E4',
        tint: '#9A734C',
        activeTint: '#1B140C',
        link: '#1E3799',

        surface: ['rgb(62, 83, 115)', 'hsla(220, 16%, 89%, 1)', 'hsla(220, 16%, 84%, 1)', 'hsla(220, 16%, 79%, 1)', 'hsla(220, 16%, 74%, 1)', 'hsla(220, 16%, 70%, 1)', 'hsla(220, 16%, 65%, 1)', 'hsla(220, 16%, 60%, 1)', 'hsla(220, 16%, 55%, 1)', 'hsla(220, 16%, 50%, 1)', 'hsla(0, 15%, 15%, 1)', 'hsla(0, 15%, 1%, 1)'],

        "accent1": "hsla(230, 93%, 43%, 1)",
        "accent2": "hsla(230, 93%, 45%, 1)",
        "accent3": "hsla(230, 93%, 48%, 1)",
        "accent4": "hsla(230, 93%, 50%, 1)",
        "accent5": "#183df7",
        "accent6": "hsla(230, 93%, 55%, 1)",
        "accent7": "hsla(230, 93%, 58%, 1)",
        "accent8": "hsla(230, 93%, 60%, 1)",
        "accent9": "hsla(230, 93%, 63%, 1)",
        "accent10": "hsla(230, 93%, 65%, 1)",
        "accent11": "hsla(250, 50%, 95%, 1)",
        "accent12": "hsla(250, 50%, 95%, 1)"
    },
    gap: (v: number) => v * 8,
} as const

const darkTheme = {
    colors: {
        background: '#111d22',
        foreground: '#182a33',
        typography: '#FFFFFF',
        dimmed: '#A8A198',
        tint: '#C9AD92',
        activeTint: '#FFFFFF',
        link: '#0C2461',

        surface: ['hsla(220, 16%, 1%, 1)', 'hsla(220, 16%, 6%, 1)', 'hsla(220, 16%, 12%, 1)', 'hsla(220, 16%, 17%, 1)', 'hsla(220, 16%, 23%, 1)', 'hsla(220, 16%, 28%, 1)', 'hsla(220, 16%, 34%, 1)', 'hsla(220, 16%, 39%, 1)', 'hsla(220, 16%, 45%, 1)', 'hsla(220, 16%, 50%, 1)', 'hsla(0, 15%, 93%, 1)', 'hsla(0, 15%, 99%, 1)'],

        "accent1": "hsla(230, 93%, 35%, 1)",
        "accent2": "hsla(230, 93%, 38%, 1)",
        "accent3": "hsla(230, 93%, 41%, 1)",
        "accent4": "hsla(230, 93%, 43%, 1)",
        "accent5": "hsla(230, 93%, 46%, 1)",
        "accent6": "hsla(230, 93%, 49%, 1)",
        "accent7": "hsla(230, 93%, 52%, 1)",
        "accent8": "hsla(230, 93%, 54%, 1)",
        "accent9": "hsla(230, 93%, 57%, 1)",
        "accent10": "hsla(230, 93%, 60%, 1)",
        "accent11": "hsla(250, 50%, 90%, 1)",
        "accent12": "hsla(250, 50%, 95%, 1)"
    },
    gap: (v: number) => v * 8,
} as const

const appThemes = {
    light: lightTheme,
    dark: darkTheme
}

const breakpoints = {
    xs: 0,
    sm: 300,
    md: 500,
    lg: 800,
    xl: 1200,
}

type AppBreakpoints = typeof breakpoints
type AppThemes = typeof appThemes

declare module 'react-native-unistyles' {
    export interface UnistylesThemes extends AppThemes { }
    export interface UnistylesBreakpoints extends AppBreakpoints { }
}

StyleSheet.configure({
    settings: {
        adaptiveThemes: true
    },
    themes: {
        light: lightTheme,
        dark: darkTheme,
    },
    breakpoints,
})