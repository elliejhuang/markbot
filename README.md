# Markbot

A dev-only overlay for reviewing a page in place. Click anything to leave a note,
check the layout at real device widths, then hand the whole thing to an AI coding
agent as Markdown.

It exists because the loop between *noticing* something is wrong and *describing*
it precisely enough to fix is where design feedback usually dies — screenshots
lose the selector, and "the spacing under the heading looks off" loses which
heading. Markbot keeps the note attached to the element and exports both.

## Two modes

**View** — a breakpoint switcher: Phone (390), Narrow (1024), Wide (1440).

Each preview is a real `<iframe>`, not a width-constrained `<div>`. That
distinction is the entire point: media queries answer to the viewport, so
narrowing an element inside a wide window still serves it desktop CSS. You would
be looking at a thin desktop layout and calling it mobile. The framed document
genuinely reports `innerWidth: 390` and lays out accordingly. Widths that don't
fit the real window scale down, with the scale shown in the label.

**Thumb zones** — while the phone preview is open (Tab, or the phone button),
a thumbprint button appears in the toolbar. Tap it to cycle **off → one thumb
(right hand) → two thumbs**. It lays a pale overlay over the screen, with
Comfort in green, Stretch in yellow and Risk in red, so you can see where a
design's controls fall relative to reach. The overlay ignores the pointer, so
the page underneath stays clickable and annotatable, and your choice is
remembered between visits.

**Annotate** — an element picker. Click anything to attach a note. Notes
accumulate per element rather than replacing each other, and each one is
separately deletable. Type sliders (font-size, weight, letter-spacing,
line-height) preview a change live on the real element, and appear only when the
element has direct text of its own.

The note panel opens under the element you picked. If it's covering what you're
writing about, drag it from any bare part of the panel (not a field or button).
It remembers where you left it, and double-clicking the panel puts it back under
the element.

`Esc` switches between Annotate and View, and does nothing else: it never closes a panel or preview, and the page doesn't see it.

**Copy brief** exports everything as Markdown, grouped by page:

```markdown
## /about
- **section.reach** ("Let's talk! Reach out to…")
  Comment: put these on the same line, the fade looks sloppy
  - font-size: 18px → 21px
```

Paste that into Claude Code, Cursor, or whatever you use.

Images attached to notes travel with it: **Copy brief** puts the text and the
images on the clipboard together (the images stacked into one PNG, numbered to
match the `#1`, `#2` in the brief), so one paste carries both. Whether the image
lands depends on where you paste — an app that accepts pasted images will take
it; a plain-text field gets the text only. Videos are too big for the clipboard
and stay "shared separately".

## Install

### React component

```sh
npm i -D markbot
```

```tsx
import { Markbot } from "markbot";

function App() {
  return (
    <>
      <YourApp />
      <Markbot />
    </>
  );
}
```

Put it anywhere, ideally at the root. It renders nothing on the server and in
production builds (`process.env.NODE_ENV === "production"`), so it is safe to
leave in. It lives in your own React tree and uses your copy of React (18 or
newer). Pass `enabled` to override the default, e.g. `<Markbot enabled={isStaging} />`.

In Next.js it works in the App Router as-is (the file carries `"use client"`).
For an Astro or other non-React page, use the script tag below instead.

### Script tag — any project, any framework

```html
<!-- only in development -->
<script src="/markbot.js"></script>
```

Copy `dist/markbot.js` into your public/static directory. It self-mounts on
load, injects its own styles, and needs nothing else. React is bundled in, so it
doesn't care what your project is built with.

### Bookmarklet — any page, including ones you don't control

```js
javascript:(()=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/elliejhuang/markbot@main/dist/markbot.js';document.head.appendChild(s)})()
```

Save that as a bookmark. This is the only form that works against a deployed
site, or on a phone, without a dev server.

### Self-mounting import — no React in your app

```js
if (import.meta.env.DEV) import("markbot/auto");
```

`markbot/auto` is the script-tag build as a module: importing it mounts the
overlay with its own bundled React. Guard the import yourself. It deliberately
doesn't try to detect "development", because the bookmarklet's whole purpose is
running somewhere that looks like production.

Astro projects can't use a `client:` directive for this: a static import puts the
whole thing in the production bundle even when the component never renders. Mount
it from a script instead, so the dead branch is eliminated at build time:

```astro
<script>
  if (import.meta.env.DEV) await import("markbot/auto");
</script>
```

## API

Auto-mounting covers almost everything, but the entry also exports:

```ts
// from "markbot/auto"
mountMarkbot(): void      // no-op if already mounted
unmountMarkbot(): void    // for a bookmarklet that toggles
isMarkbotMounted(): boolean
```

## Notes

Annotations persist to `localStorage` under `markbot:annotations`, so they
survive reloads but are per-origin — notes taken on `localhost:4321` won't appear
on a deployed URL.

The overlay skips mounting when the URL carries `?ds-preview=1`, which is the
flag it puts on its own breakpoint iframes. Without that, a preview would render
a second toolbar over itself and could open a third iframe inside that.

## Build

```sh
npm install
npm run build     # → dist/markbot.js (script tag) and dist/react.js (component)
```

`dist/markbot.js` is one IIFE, ~66kb gzipped, styles inlined. Single file on purpose: a bookmarklet
has nowhere to put a sidecar stylesheet.

`dist/react.js` is the component build: ESM, React left external, styles
inlined and injected on mount.

`dist/` is committed rather than gitignored, which is unusual for a
library and deliberate here: two of the three install routes above fetch the
built file straight from the repo, so a source-only repo would leave the
bookmarklet with nothing to point at. Rebuild and commit it with any source
change.
