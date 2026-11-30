# Architecture

```text
Application
  └── @parisharma/enterprise-design-system
      ├── Components (React + TypeScript)
      ├── Tokens (CSS custom properties)
      ├── Styles (Tailwind-compatible CSS)
      ├── Storybook (component catalogue)
      └── Quality
          ├── Vitest + React Testing Library
          ├── Keyboard and semantic accessibility checks
          └── Chromatic-ready visual stories
```

## Component contract
- Components use semantic HTML and native browser controls wherever practical.
- Public props are typed and native HTML props are forwarded for familiar usage.
- Theme values are CSS custom properties, scoped by `data-theme="light|dark"`.
- Components are exported from `src/index.ts` and bundled as an ESM/CJS package.

## Accessibility strategy
Labels are connected to controls, state is exposed through ARIA where appropriate, dialogs use `role=dialog` and `aria-modal`, progress uses the progressbar pattern, and controls retain visible keyboard focus. Before release, run axe in Storybook and manually verify keyboard-only navigation and at least one screen reader (NVDA or VoiceOver). A full WCAG 2.2 audit is a release activity, not something a unit test alone can certify.
