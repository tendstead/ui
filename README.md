# @tendstead/ui

Svelte 5 / TypeScript shell for independent Tendstead tools. This is a working package and synthetic demo, with no backend, authentication, or live downloads. Licensed under the [MIT License](LICENSE).

## Screenshots

| App shell | Modal |
| --- | --- |
| [![Desktop Tendstead shell with sidebar navigation and a sample receipt overview](docs/screenshots/app-shell.png)](docs/screenshots/app-shell.png) | [![Modal showing a sample list and a close button over a dimmed app shell](docs/screenshots/modal.png)](docs/screenshots/modal.png) |

| Form controls in light mode | Validation in dark mode |
| --- | --- |
| [![A filled form with a text field, textarea, select, checkbox, and action buttons](docs/screenshots/form-controls.png)](docs/screenshots/form-controls.png) | [![A dark form with an invalid name field and a visible error message](docs/screenshots/form-validation-dark.png)](docs/screenshots/form-validation-dark.png) |

## Upgrading

AppShell now uses Svelte attachments. If your app uses Svelte 5.20–5.31, upgrade to Svelte 5.32 or later in the 5.x series before updating this package. The component props are unchanged.

## Run the demo

```sh
npm ci
npm run dev                 # http://localhost:5173; watches package + demo
npm run build               # dist package + demo-dist static demo
npm run preview             # built demo, port 4173 by default
```

Development and CI use Node 26.15.1 (Active LTS) and require Svelte >=5.32. The demo consumes the package's built exports, as an independent app would. Source changes rebuild `dist` in dev mode. Demo links update history; Back/Forward work. Try `/?app=downloader` or `/?theme=dark&long=1&services=1&account=1`. `route=/receipts/review/42`, `controls=1`, `admin=1`, and `denied=1` provide deterministic fixtures. Add `accountForm=1&account=1` to exercise consumer account labels and explicit input IDs. Expand Demo configuration for reactive controls. Receipt Menu includes Collections and Statistics under Explore, a zero-badge Review queue, and optional Administration (`admin=1` or its fixture control). Connected-service examples are synthetic Shopping list (receipts) and Media library (downloader) links supplied by the demo, with no package-owned catalog. All sample data and actions stay local.

## Use in an app

Build and `npm pack` locally, then install the resulting tarball in your app. Import the theme explicitly; no Tailwind, reset or SvelteKit required.

Release-labelled PRs automatically publish versioned tarballs on GitHub after
verification and publish the same package to npm through trusted publishing.
See [the release guide](docs/releases.md) for labels, installation, and retry instructions.

```svelte
<script lang="ts">
  import { AppShell, type Destination } from '@tendstead/ui';
  import '@tendstead/ui/theme.css';
  let pathname = $state('/'); // supply this from your app's router
  const destinations: Destination[] = [
    { id: 'overview', label: 'Overview', href: '/', match: 'exact' },
    { id: 'receipts', label: 'Receipts', href: '/receipts', badge: 0 },
    { id: 'settings', label: 'Settings', href: '/settings' },
  ];
</script>
<AppShell brand="Tendstead" appLabel="Receipts" pageTitle="Overview"
  {pathname} {destinations} mobilePrimaryIds={['overview', 'receipts']}
  primaryAction={{ id: 'add', label: 'Add', onclick: () => {} }}>
  {#snippet pageActions()}<button type="button">Export</button>{/snippet}
  <p>Your app content.</p>
</AppShell>
```

The package exports `AppShell` and `AppShellProps`, `Destination`, `NavigationGroup`, `ServiceLink`, `PrimaryAction`, `ShellIcon` types. Destinations have unique IDs and optional app-supplied Svelte icon components, `groupId`, `badge` (including zero), `visible`, `permitted` and `match: 'exact' | 'prefix'`. Supply `groups={[{id:'manage',label:'Manage'}]}` to label groups. Active matching expects root-relative destination paths such as `/receipts`; the most specific segment-aware route wins, and query/hash are ignored. Relative hrefs are allowed for navigation but are not resolved against the current route for active matching. Filtered or unknown mobile IDs disappear; every permitted destination remains in Menu. Keep primary IDs to a small curated set. Primary actions support `href` or `onclick`; account and pageActions are optional Svelte snippets.

Links use normal browser navigation. For client routing, supply `onNavigate={(event, destination) => { event.preventDefault(); router.goto(destination.href); }}` and feed the current pathname back to the shell. The callback runs for ordinary left clicks only; modified clicks retain browser behavior. The shell does not intercept unrelated content links. Apps own route transitions, data, authorization and document titles.

Optional connected services use ordinary same-tab anchors:

```ts
const serviceLinks = [
  { id: 'shopping', label: 'Shopping list', href: 'https://shopping.example.test/' },
  // Only include an admin service if this app's trusted configuration permits it.
];
```

Pass `serviceLinks` to the shell. Empty is the default, with no placeholder section. Services appear in the sidebar and complete mobile menu, never primary tabs. The shell does no discovery, probing, credential sharing or server communication. Visible/permitted flags only control presentation: each destination server must authorize access. Unsafe obvious non-navigation protocols are omitted. App configuration and contextual handoff/return paths remain app responsibilities.

## Form controls

Import `@tendstead/ui/theme.css` to use these classes on native HTML elements.
They follow the nearest `data-theme` and also work outside `AppShell`.

| Class | Use |
| --- | --- |
| `ts-button` | Primary button or link styled as an action |
| `ts-button ts-button--secondary` | Secondary action |
| `ts-button ts-button--danger` | Destructive action |
| `ts-input` | Text-like inputs and textareas |
| `ts-select` | Native selects |
| `ts-checkbox` | Native checkboxes |
| `ts-checkbox-label` | Wrap a checkbox and its label in a single clickable row |

```html
<button type="submit" class="ts-button">Save</button>
<label for="name">Name</label>
<input id="name" name="name" class="ts-input" required />
<label class="ts-checkbox-label">
  <input type="checkbox" name="reminder" class="ts-checkbox" />
  Send a reminder
</label>
```

Set `type`, `disabled`, `required`, labels, and event handlers as you would
for any native control. Use the app's translation catalog for form labels.
Open the demo at `/?controls-demo` or `/?controls-demo&theme=dark`.

### Form layout and feedback

Use `ts-form` to space the form's sections and `ts-field` to group a label,
control, and optional feedback. Use `ts-form-actions` for a row of actions that
wraps on narrow screens.

```html
<form class="ts-form">
  <div class="ts-field">
    <label class="ts-field-label" for="email">Email</label>
    <input
      class="ts-input"
      type="email"
      id="email"
      name="email"
      required
      aria-invalid="true"
      aria-describedby="email-help email-error"
    />
    <p class="ts-field-help" id="email-help">Use your work email.</p>
    <p class="ts-field-error" id="email-error">Enter a valid email address.</p>
  </div>
  <div class="ts-form-actions">
    <button class="ts-button" type="submit">Save</button>
  </div>
</form>
```

Decide when to validate in the app. When displaying an error, set
`aria-invalid="true"` on the control and include the error's ID in
`aria-describedby`. Remove both when the error clears, keeping any help-text ID.

## Language

Pass your app's active language as `locale` to `AppShell` and `Modal`. The
package translates its own labels in English and German, including accessible
names. German locale tags such as `de-DE` select German. An omitted or
unsupported locale falls back to English. Labels update when the prop changes.
Translate app-supplied values such as page titles, navigation items and modal
titles through your app's own translation code.

## Modal

Use `Modal` for a titled overlay. Bind `open` to show or dismiss it from your app and receive updates when the user presses Escape or uses the close button. The browser makes the background inert and returns focus to the previously focused element. Pass `returnFocus` to specify a target, including when a pointer interaction opens the modal without focusing its trigger.

By default the close button follows `locale`. Pass `closeLabel` to supply a custom label.

```svelte
<script lang="ts">
  import { Modal } from '@tendstead/ui';
  import '@tendstead/ui/theme.css';

  let open = $state(false);
  let trigger = $state<HTMLButtonElement>();
</script>

<button type="button" bind:this={trigger} aria-haspopup="dialog" onclick={() => (open = true)}>
  Show details
</button>
<Modal title="Sample details" closeLabel="Close details" bind:open returnFocus={trigger}>
  <p>Contents supplied by your app.</p>
</Modal>
```

The close label defaults to `Close`. Long content scrolls inside the dialog. Set `--ts-modal-max-width` on an ancestor to override the default of `60rem`. Try the interactive example at `/?modal=1`.

## Theme and layout

Set `data-theme="dark"` or `data-theme="light"` on an ancestor. Override `--ts-primary`, `--ts-on-primary`, `--ts-nav`, `--ts-on-nav`, `--ts-selection`, `--ts-on-selection`, `--ts-surface`, `--ts-surface-subtle`, `--ts-text`, `--ts-muted`, `--ts-border`, `--ts-focus`, and `--ts-font` there. Defaults use neutral surfaces and purple `#6750A4`; token changes need contrast review. Theme CSS applies shell geometry and box sizing inside the shell; ordinary content links retain app/browser styling. No external fonts or images are fetched.

Desktop sidebar starts at 768 CSS px. It stays within the viewport while the document scrolls, and its own scroll area is keyboard focusable for short screens and long destination maps. Smaller layouts use primary navigation and a complete modal drawer with focus trapping/return, Escape/backdrop dismissal, inert background, scroll lock, and resize/unmount cleanup. Bottom clearance follows the measured navigation height; safe areas are included. Your content must still wrap responsibly.

## Docker

```sh
docker compose up --build dev    # http://localhost:5173; source + demo watched
docker compose up --build demo   # http://localhost:8080; static demo, SPA fallback
docker compose run --build --rm test
```

`Dockerfile` provides dev, build and static demo targets; `Dockerfile.test` uses `mcr.microsoft.com/playwright:v1.64.1-noble`, matching pinned Playwright 1.64.1. No image is pushed or deployed. For canonical visual changes and ownership-preserving mounted test runs, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Verify

```sh
npm run check
npm run test:unit          # navigation/config contracts
npm run test:consumer      # npm pack -> independent temp app build + SSR
npm run test:browser       # Chromium, Firefox, WebKit
npm run test:visual        # Chromium reference comparisons; never updates
npm run verify            # all above, plus package/demo build
```

Install browser binaries with `npx playwright install --with-deps` for host behavior runs. Use the canonical container for screenshot comparisons. CI runs the same full verification and retains HTML reports, traces, screenshot actual/diff files, and references. Initial automated baselines are provisional pending human design review. Automated accessibility and browser checks do not replace real phone, safe-area, touch or software-keyboard testing. See [CONTRIBUTING.md](CONTRIBUTING.md) for manual acceptance and baseline review.

Configuration may change while a drawer is open. When an app removes a focused navigation destination or account snippet, focus recovers inside the dialog; the standard modal close still returns focus to Menu.

## Application preferences and translations

Create one preferences store per application and give it a stable storage key.
PreferenceControls initializes it on mount, follows browser defaults until an
explicit choice, and updates the document language and theme. Without storage,
choices still work for the current page. For a custom control call initialize
on mount. Pass the same locale to AppShell and Modal.

```svelte
<script lang="ts">
  import { PreferenceControls, createPreferences, messages, translations } from '@tendstead/ui';
  const preferences = createPreferences('example');
  const copy = translations({ en: { title: 'Garden' }, de: { title: 'Garten' } });
</script>
<PreferenceControls {preferences} />
<h1>{copy($preferences.locale).title}</h1>
<button>{messages($preferences.locale).save}</button>
```

Keep application vocabulary in its own catalogs. Shared controls and common
actions use messages(locale). Both support German regional tags and fall back
to English for unsupported locales.
