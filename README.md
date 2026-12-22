# @connorhoehn/ui-components

ui-components is a React component library and a set of page templates for
realtime and work apps: tables, forms, chat, presence, calls, documents,
pipelines, search and graphs. Its aim is that you build a page by filling in a
template, not by writing markup and styles. It is for people, and coding agents,
building React 19 apps. It is not a design kit to copy from:
you install it and import from it.

## Paste this into Claude or Codex

```text
Add @connorhoehn/ui-components to this React app and build one page with it.

1. Check that this project uses React 19. If it doesn't, tell me before you change it.
2. Run: npm install github:connorhoehn/ui-components react react-dom react-router yjs \
  recharts @dnd-kit/core @dnd-kit/sortable
   Skip the ones already in package.json. No GitHub account or token is needed;
   do not add an .npmrc registry line. The package is already built.
3. In node_modules/@connorhoehn/ui-components/ read docs/COMPONENT_INDEX.md first.
   Its "Canonical choices" table names the one component to use for each job.
   Then read docs/consumer-adoption.md and skills/ui-page-build/SKILL.md.
4. Import "@connorhoehn/ui-components/styles.css" once, at the app entry.
5. Ask me what page I want. Start it from a template (CollectionPage,
   MasterDetailPage, DetailPage, DashboardPage, SettingsPage or PageFrame) inside
   one AppShell. Import from the subpath the index names, usually /shared, not from
   the package root. Don't hand-write markup, colours or inline styles for something
   the library has.
6. Typecheck, build, open the page, and look at it at desktop and phone width.
7. Report the template and components you used, the files you changed, and anything
   the library was missing.

Don't deploy anything or create cloud resources.
```

## By hand

```bash
npm install github:connorhoehn/ui-components react react-dom react-router yjs \
  recharts @dnd-kit/core @dnd-kit/sortable
```

To browse the components, run the demo site on http://localhost:5174:

```bash
git clone https://github.com/connorhoehn/ui-components
cd ui-components
npm ci
node scripts/install-realtime-modules-release.mjs
npm run demo
```

## Example

```tsx
import { AppShell, Button, CollectionPage } from '@connorhoehn/ui-components/shared';
import '@connorhoehn/ui-components/styles.css';

type Session = { id: string; name: string; host: string };

const sessions: Session[] = [
  { id: '1', name: 'Design review', host: 'Ana' },
  { id: '2', name: 'Weekly planning', host: 'Sam' },
];

export function SessionsPage() {
  return (
    <AppShell header={<strong>Acme</strong>}>
      <CollectionPage<Session>
        title="Sessions"
        description="Active and recent calls."
        headerActions={<Button variant="primary">New session</Button>}
        table={{
          data: sessions,
          keyField: (row) => row.id,
          columns: [
            { key: 'name', header: 'Name' },
            { key: 'host', header: 'Host' },
          ],
        }}
      />
    </AppShell>
  );
}
```

[docs/surfaces.md](docs/surfaces.md) lists the other subpaths. The chat, presence
and call components get live data from
[realtime-modules](https://github.com/connorhoehn/realtime-modules), which is
optional.
