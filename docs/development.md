# Working on the library

```bash
npm ci
node scripts/install-realtime-modules-release.mjs   # the optional realtime peer, when ../realtime-modules is not checked out
npm run dev               # vite build --watch
npm run build             # library build for every entry point
npm test                  # vitest
npm run lint              # type-check src and demo
npm run demo              # demo site on http://localhost:5174
npm run storybook         # Storybook on http://localhost:6006
npm run test:e2e          # Playwright end-to-end tests
npm run test:e2e:storybook
npm pack                  # tarball for a consumer to install
```

Repo guards, each enforcing a rule the type checker cannot:

```bash
npm run lint:static-styles   # no new static inline styles
npm run lint:hex-colors      # no arbitrary hex colours; use tones and tokens
npm run lint:node-controls   # form controls come from the forms components
npm run lint:readme          # imports in the README and docs/surfaces.md must exist
npm run snapshot:exports     # refresh the public export snapshot
```

Conventions: style with Tailwind classes composed through `cn()` and the tokens in
`src/styles.css`, not inline `style`; give every exported component a test and a story.
