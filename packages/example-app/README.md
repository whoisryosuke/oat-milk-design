# Example App

Example app with Oat Milk UI using Vite as bundler and React + TypeScript as frontend.

Shows proper setup for using UI and Styled System libraries alongside eachother.

## Process

1. Create new Vite app: `pnpm create vite`
1. Install the UI and Styled System libraries: `pnpm add @whoisryosuke/oat-milk-design @whoisryosuke/oat-milk-styled-system`
1. Install Panda CSS as a dev dep: `pnpm add -D @pandacss/dev @pandacss/types`
1. Run the Panda CSS init: `pnpm panda init`
1. Copy the Panda config from here. It adds the Oat Milk preset basically.
1. Use the components like `<Box>` or style components with `css()` (see [`App.tsx`](./src/App.tsx) for an example)

## Development

1. `pnpm i`
1. `pnpm dev`
