---
tags:
  - load-browser-script-url
  - reference
  - browser
  - html-script
  - node

summary: |
  The reference for `@fnet/load-browser-script-url`: a browser Flownet node that validates
  `src`/`id`/`attrs`, appends a `<script>` element to `document.head` (or resolves early when
  `exists()` is truthy or an existing `<script id="...">` already has `src`), resolves with
  `{ scriptTag }` on `onload`, and rejects with an `Error` on `onerror`. Backs the
  `html-script` block in `@fnet/cli`. Covers inputs, return values, build/test, and the npm
  rename from `@flownet/lib-load-browser-script-url`.

queries:
  # Questions
  - "What options does @fnet/load-browser-script-url accept?"
  - "What does the html-script block in Flownet generate?"
  - "How does load-browser-script-url avoid loading the same script twice?"
  - "Should I use @flownet/lib-load-browser-script-url or @fnet/load-browser-script-url?"

  # Noun/keyword phrases
  - "loadBrowserScriptUrl src id exists defer async attrs"
  - "html-script loader"

  # Imperative/task forms
  - "Load an external JavaScript file dynamically in the browser"
---

# `@fnet/load-browser-script-url`

## What it is for

Browser flows often need third-party or runtime JavaScript loaded on demand without injecting
duplicate `<script>` elements. This node validates its inputs, inserts a `<script>` element
into `document.head`, and resolves when the browser fires `onload`.

## Input

| Field | Required | |
|---|---|---|
| `src` | yes | String URL assigned to `script.src` (rejects with `Error('Invalid src provided.')` if not a string) |
| `id` | no | String DOM `id` (rejects with `Error('Invalid id provided.')` if truthy and not a string) |
| `exists` | no | `() => boolean` guard; if it returns truthy, resolves immediately with `{ message: 'Script already exists' }` |
| `defer` | no | Boolean assigned to `script.defer` when provided |
| `async` | no | Boolean assigned to `script.async` when provided |
| `attrs` | no | Object whose enumerable keys are assigned directly onto `scriptTag` (rejects with `Error('Invalid attrs provided.')` if truthy and not an object) |

## What it returns

```js
import loadScriptUrl from '@fnet/load-browser-script-url';

const { scriptTag } = await loadScriptUrl({
  src: 'https://example.com/sdk.js',
  id: 'example-sdk',
  async: true,
});
```

- Resolves with `{ message: 'Script already exists' }` when `exists()` returns truthy.
- Resolves immediately with `{ scriptTag }` if a `<script id="...">` already exists in the document and already has `scriptTag.src`.
- Otherwise sets `type = "text/javascript"`, applies `defer`, `async`, `attrs`, and `src`, appends the tag to `document.head`, and resolves with `{ scriptTag }` on `onload` (chaining any previous `onload`).
- Rejects with `Error('Failed to load script at <src>')` on `onerror` (chaining any previous `onerror`).

## Who composes it

- **`@fnet/cli`** (`src/builder/runtimes/bun/flow-builder.js`): backs the `html-script` flow block (`master: "src"`), generating code that imports and calls this package in browser apps.

## The npm name

The node was published as `@flownet/lib-load-browser-script-url` (last version `0.2.3`). From
version `0.2.4` it is published as `@fnet/load-browser-script-url`. The old name stays on npm
and receives no further updates.

## Build and test

```sh
fnode build          # builds .workspace/dist (bun runtime)
bun test test        # test/load-browser-script-url.test.js
```

## Limits

- Browser-only: requires a global `document` with `querySelector`, `createElement`, and `head.appendChild`.
- `attrs` assigns properties directly onto the DOM element (`scriptTag[key] = attrs[key]`), not via `setAttribute`.
