# Next Docs Site

A documentation site built from markdown files, exported as static HTML. Sidebar
sections, anchors on every heading, a table of contents, previous and next links,
and a search box that works without a server.

![Docs page](docs/screenshots/docs.png)

## What it does

- Reads every `.md` file in `content/`, with front matter for `title`, `section`,
  `order` and `description`.
- Renders the markdown, gives each `h2` and `h3` an id so anchors work, and builds
  the table of contents from the same pass.
- Builds the sidebar from `section` and `order`, and works out previous and next
  from that same reading order.
- Writes a search index at build time and searches it in the browser, scoring title
  matches above headings above body text.
- Exports to plain files in `out/`: no Node process runs when someone reads it.

## The parts that are actually interesting

**The search index is built once, not per keystroke.** `npm run prebuild` walks the
content folder and writes `public/search-index.json`: one entry per page with its
title, headings, description and a stripped-down copy of the text. The browser
fetches that file on the first focus and scores it in memory. No API, no server, no
index shipped inside the JavaScript bundle.

**Anchors and the table of contents come from one pass.** Marked renders headings
without ids, so `#totals` links would go nowhere. `addHeadingIds()` rewrites every
`h2` and `h3`, slugifies the text, and collects the heading list in the same
replace. The right-hand contents and the anchor links therefore cannot disagree.

**Static export changes how routing works.** There is no server to resolve
`/docs/[slug]`, so `generateStaticParams` lists every page and `trailingSlash` makes
each one a folder with an `index.html`. That is why every URL ends in a slash and
why the same build works on any static host.

**One build serves two roots.** `BASE_PATH` sets Next's `basePath` and
`assetPrefix`, and `NEXT_PUBLIC_BASE_PATH` gives the search box the same prefix for
its `fetch`. That is what lets the demo sit at `/demo/docs-site/` without a rewrite
rule.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # 19 tests
npm run build    # static site in out/

# to serve it from a subfolder:
BASE_PATH=/demo/docs-site NEXT_PUBLIC_BASE_PATH=/demo/docs-site npm run build
```

## Tests

19 tests with vitest, all on the content pipeline rather than the pixels:

- Front matter: keys, quoted values, a file with none.
- Slugging: punctuation, numbering, whitespace.
- Heading ids: ids added, table of contents collected, `h1`/`h4` ignored, inline
  markup stripped from the label.
- Markdown: fenced code and tables render.
- Reading order: ten pages, index first, sections in order, prev/next at the edges
  and in the middle, unknown slug handled.
- Search index: one entry per page with every field, and no markdown syntax left in
  the text.

## Limits

- No versioning, no translations, no dark mode.
- Search is substring scoring, not fuzzy matching: a typo finds nothing.
- Content is compiled into the build, so a change needs a rebuild.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 14 (app router), static export |
| Markdown | marked, plus a small pass for heading ids |
| Search | build-time JSON index, scored in the browser |
| Tests | vitest |
| Styling | one CSS file, no framework |

## Screenshots

![Home](docs/screenshots/home.png)

## License

MIT, Mostafa Ahmed.
