# Installation guide

There are two ways to use Future Thinking Studio. The quickest needs no installation at all; the other runs the
open-source community edition on your own computer or web server.

- [The no-install option: the hosted edition](#the-no-install-option-the-hosted-edition)
- [Run the community edition on your computer](#run-the-community-edition-on-your-computer)
- [Build a static version](#build-a-static-version)
- [Host it yourself](#host-it-yourself)
- [For developers: build your own edition](#for-developers-build-your-own-edition)

## The no-install option: the hosted edition

Open [futurethinkingstudio.coachsteff.live](https://futurethinkingstudio.coachsteff.live) in a recent browser.
That is all. It is the same studio as the community edition, with a few additions around it:

- **Sign in** with a coachsteff.live account to keep your models with your account, in folders, and open them
  again later on any computer. Without an account you can work just as well, but your model lasts only as long as
  the browser tab: close the window and it is gone. A model file or a share link always works, with or without
  an account (see [The Share menu](guide/09-share.md)).
- A **System archetypes** folder beside the starter models, for everyone: the ten classic archetypes as small
  models, each with its story.
- **Leverage and Leap members** also get:
  - the **assistant**, a panel beside every step that reads your model, answers questions about it and, when
    you ask, makes changes in it (see [The assistant](guide/11-assistant.md));
  - **export styling**: light or dark colours, shadows and the copyright line of exported images
    (see [Settings](guide/10-settings.md#exporting-images-hosted-edition-members)).

Learn members have an account with saved models and folders, without the assistant or export styling.

## Run the community edition on your computer

The community edition is complete on its own. It has no accounts and no server: your models stay in your browser
unless you share them.

### What you need

- **Node.js 20 or later**, from [nodejs.org](https://nodejs.org). It includes `npm`, the package manager used below.
- **Git**, to download the code. (You can also download the code as a ZIP file from GitHub instead.)
- A recent browser: Chrome, Edge, Firefox or Safari.

Check what you have in a terminal:

```bash
node --version
```

```bash
git --version
```

### Download and start

```bash
git clone https://github.com/CoachSteff/future-thinking-studio.git
```

```bash
cd future-thinking-studio
```

```bash
npm install
```

```bash
npm run dev
```

The studio now runs on **http://localhost:4110**. Open that address in your browser. The development server
always uses port 4110; if another program already uses that port, it stops with an error instead of picking
another one. Stop the server with `Ctrl+C` in the terminal.

A few things to know about a local copy:

- The interface opens in English the first time. Click **NL** (or **FR**) at the top right to switch; the choice
  is remembered in that browser.
- QR codes and share links point to `localhost`, which only your own computer can open. The QR dialog warns
  about this. To use them in a workshop, host the studio on a public address (see below).
- `npm test` runs the studio's automated tests.

### Updating

```bash
git pull
```

```bash
npm install
```

Then start it again with `npm run dev`.

## Build a static version

```bash
npm run build
```

This checks the code and writes a static version of the studio to the `dist/` folder: plain HTML, CSS and
JavaScript with relative paths, and no server code. To look at the built version on your own computer before you
upload it:

```bash
npm run preview
```

The preview runs on http://localhost:4111.

## Host it yourself

Copy the **contents** of `dist/` to any web server or static host: your own web server, a shared hosting account,
GitHub Pages, Netlify, an internal company server. It works in the root of a site
(`https://studio.example.org/`) and in a subfolder (`https://example.org/tools/studio/`), because every path in
the build is relative. There is no database and nothing to configure on the server.

Once the studio runs on a public address, share links and QR codes point to that address, so participants can
open them on their own laptop or phone.

Each visitor's models live in their own browser (`localStorage`), so nothing is stored on your server. The flip
side: clearing the browser's site data removes the models. Ask participants to save important models as a file
(**Share > Save as file**).

The code is licensed under AGPL-3.0-or-later. If you run a modified version for other people, you must offer them
your changes under the same licence.

## For developers: build your own edition

The community edition is also a package that another app can build on, without changing the studio itself. The
hosted edition is built this way. An **edition** is an object you pass to `mount()`; it decides what the studio
adds around the method: an account button, a model library, an assistant panel, extra settings sections, extra
starter folders.

Depend on the package from GitHub, pinned to a release tag:

```json
"dependencies": {
  "future-thinking-studio": "github:CoachSteff/future-thinking-studio#v0.7.5"
}
```

Then start the app with your own edition object:

```ts
import { mount } from 'future-thinking-studio';
import 'future-thinking-studio/styles.css';

mount({
  id: 'my-edition',
  persistLocally: false,            // work lasts as long as the browser tab
  TopbarExtra: AccountButton,       // controls at the right of the top bar
  ModelMenuItems: LibraryItems,     // extra entries at the top of the Share menu
  Aside: Assistant,                 // a panel beside every step
  starterFolders: [/* folders beside the starter models */],
  projects: { Panel: MyModels, useRecent: useRecentModels, open: (id) => openFromAccount(id) },
  settingsSections: [/* sections after the studio's own, before About */],
  useExportStyling: () => isPaidMember(),
  messages: { nl: { /* ... */ }, en: { /* ... */ }, fr: { /* ... */ } },
});
```

Every field is optional and does nothing when it is absent:

| Field | What it does |
|---|---|
| `id` | A short name, for logs and tests. |
| `persistLocally` | `true` keeps the open model in the browser between visits (`localStorage`); `false` keeps it only while the tab is open (`sessionStorage`). |
| `TopbarExtra` | A component at the far right of the top bar, after the language and theme switches. |
| `ModelMenuItems` | Extra items at the top of the Share menu. They receive `close()` to call after acting. |
| `Aside` | A panel at the right edge of every step (not while presenting full screen). `currentView()` tells it what is on screen. |
| `starterFolders` | Extra folders of models under Projects, after the built-in starters. Each has an `id`, a `label` and `description` (keys in `messages`) and `models(locale)`. |
| `projects` | Your own place for saved models instead of the browser library: a `Panel` at the top of Projects, a `useRecent` hook for the sidebar's Recent list, and `open(id)`. |
| `useExportStyling` | A React hook that returns `true` when this person may style exported images. Without it, exports are light, without shadows and with the copyright line. |
| `settingsSections` | Extra sections in the Settings panel, listed after the studio's own and before About. Sections with the same `group` key share a heading. |
| `screens` | Extra screens in the sidebar, below the method steps, at the address `#/x-<id>`. |
| `messages` | Your own interface text per language (`nl`, `en`, `fr`). Dutch is the fallback. |

Import only from the package root. It exports, among others, `mount`, the edition types, the model store
(`useStudio`), the preferences store (`usePreferences`), the share helpers, the translation function, the map
preview (`MiniMap`) and the engine (`engineFor`). Anything deeper in the package may change between versions. If
your edition uses Tailwind, its build must also scan this package's `src` folder.

The authoritative description is the `Edition` interface in
[`src/edition.ts`](https://github.com/CoachSteff/future-thinking-studio/blob/main/src/edition.ts) and the
"Editions" section of the studio's README.

---

Next: [Getting started](guide/01-getting-started.md)
