# Enterprise Design System

A reusable, themeable React component library built with TypeScript, CSS design tokens, Tailwind CSS compatibility, Storybook and Vitest/React Testing Library.

## Requirements
- Node.js 18.18+ (20 LTS recommended)
- npm 9+

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Quality commands
```bash
npm run typecheck
npm test
npm run build
npm run storybook
npm run build-storybook
```

## Build the npm library
```bash
npm run build:lib
```
The package output is written to `dist/`. Before publishing, change the package name in `package.json` to an available npm scope/name, remove `private` if set, sign in using `npm login`, then run `npm publish --access public` (for a scoped public package).

## Usage
```tsx
import { Button, Input, Card, ThemeProvider } from '@parisharma/enterprise-design-system';
import '@parisharma/enterprise-design-system/styles.css';

export function Example() {
  return <ThemeProvider theme="light"><Card title="Welcome"><Input label="Email"/><Button>Continue</Button></Card></ThemeProvider>;
}
```

## Themes
Wrap the application in `<ThemeProvider theme="light" />` or `<ThemeProvider theme="dark" />`. Tokens are CSS variables in `src/tokens.css`; update those values to rebrand the library.

## Design tokens and Figma
The token source is currently CSS custom properties for a low-friction runnable implementation. The next production step is to maintain matching Figma variables and add Style Dictionary transforms to generate CSS, JS and Tailwind token outputs from a single JSON source. A starter token file is in `tokens/tokens.json`.

## Accessibility
The implementation uses semantic HTML, explicit labels, ARIA state for interactive patterns and visible focus styles. This is a starter platform, not a certified WCAG 2.2 conformance claim. Complete keyboard, screen-reader, contrast and axe audits before production use.

## Visual regression
Storybook stories are configured. To run Chromatic, install/configure the Chromatic CLI, set `CHROMATIC_PROJECT_TOKEN` in the environment and run `npx chromatic --project-token=$CHROMATIC_PROJECT_TOKEN`.

## Package publishing
This repository is prepared for a library build. Publishing is intentionally not performed automatically: choose an available npm package name, verify ownership, run the build and tests, then publish using your own npm account.

## Component catalogue
See [docs/COMPONENT-INVENTORY.md](docs/COMPONENT-INVENTORY.md) for the 40+ exported component inventory and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the architecture.
