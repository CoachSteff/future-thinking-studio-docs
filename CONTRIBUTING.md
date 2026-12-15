# Contributing

**This repository does not take contributions.** It is a working example, published for educational purposes: the user
guide Steff Vanhaverbeke ([CoachSteff.live](https://coachsteff.live)) wrote for Future Thinking Studio.

You are welcome to **copy it**. Fork it, clone it, or take the parts you need, and adapt them under the
[CC BY-SA 4.0 licence](LICENSE.md), with the credit it asks for. Leave out the CoachSteff name, logos and the
"Designed by CoachSteff" signature ([TRADEMARKS.md](TRADEMARKS.md)).

Please **do not open issues or pull requests**. They will be closed without review. Changes come only from Steff's own
backlog ([BACKLOG.md](BACKLOG.md)) and are announced in the [changelog](CHANGELOG.md).

## Maintaining the guide

Notes for Steff's own sessions, and for anyone who copies the guide and wants to keep it up.

### Layout

```
README.md            what the guide is, contents, licence
en/installation.md   installation guide
en/guide/            user guide, one page per part, numbered in workshop order
images/              screenshots, shared by every language
scripts/             screenshot and link-check helpers
```

### House style

- Plain, direct English. No em dashes, no emojis.
- Use the standard systems thinking vocabulary of the studio's lexicon (`docs/lexicon.json` in the studio
  repository). Call link polarity **same** and **opposite**, marked + / − or s / o; never positive or negative.
- Name interface elements exactly as the English interface does, in bold: **Share**, **Simulate**.
- Describe only what the studio does today, for the version named in the README.

### Adding a translation

1. Copy `en/` to `nl/` or `fr/` and keep every file name, so links between languages stay predictable.
2. Translate the text and the alt text of every image. Image paths stay the same (`../../images/...`).
3. Take the interface terms from the studio's own translations and the glossary columns, so the guide uses the
   same words as the screen.
4. Link the new language from the README.

Screenshots show the English interface. A translation may take its own screenshots later, for example as
`images/nl/<name>.png`; until then the English ones serve every language.

### Retaking the screenshots

The screenshots are taken from a running studio with a small script that drives Google Chrome in headless mode.
It needs Node.js and Google Chrome, and nothing else.

1. Start the community edition: `npm run dev` in the `future-thinking-studio` repository (http://localhost:4110).
2. For the member screens, start the hosted edition's mock: `npm run dev:mock` in the hosted edition's repository
   (http://localhost:4120).
3. Run, from this repository:

```bash
node scripts/screenshots.mjs
```

To retake only some, pass part of their name, for example `node scripts/screenshots.mjs settings`. Each shot starts
from a clean browser in English, with the light theme and default text size, and opens the
`agency-growth-burnout` starter. Set `CHROME`, `STUDIO_URL` or `HOSTED_URL` to override the defaults.

The shots of [Reading a simulation](en/guide/reading-a-simulation.md) (`node scripts/screenshots.mjs reading-`) open
the studio's reference diagrams from share codes in `scripts/reading-cases.json`, which also holds the numbers the
chapter quotes. After a change to the studio's engine, regenerate that file with `scripts/reading-probe.ts` (the
command is at its top; it needs the studio repository next to this one), compare the numbers with the chapter, and
retake the shots.

### Checking links

```bash
node scripts/check-links.mjs
```

It checks every relative link and image in the Markdown files, including `#anchors`, and exits with an error if
one is broken. External links are not fetched.
