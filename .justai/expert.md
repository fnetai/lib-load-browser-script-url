---
tags:
  - load-browser-script-url
  - flownet
  - index
  - node
  - browser
  - html-script

summary: |
  The index for `fnetai/lib-load-browser-script-url` (`@fnet/load-browser-script-url`, formerly
  `@flownet/lib-load-browser-script-url`): a browser Flownet node that loads an external
  JavaScript `<script>` tag into `document.head`. Used by `@fnet/cli`'s `html-script` flow block.

queries:
  # Questions
  - "What is @fnet/load-browser-script-url?"
  - "How does the Flownet html-script block load a script?"
  - "What happened to @flownet/lib-load-browser-script-url?"

  # Noun/keyword phrases
  - "load-browser-script-url"
  - "html-script flow block"

  # Imperative/task forms
  - "Dynamically load an external JavaScript script in a browser flow"
---

# `@fnet/load-browser-script-url`

A browser Flownet node that validates parameters, creates (or reuses by `id`) a `<script>` tag
in `document.head`, and returns a Promise that resolves with `{ scriptTag }` on `onload`.

| Document | What it answers |
|---|---|
| [reference/load-browser-script-url.md](expert/reference/load-browser-script-url.md) | What it loads, its inputs and validation, who composes it, how to build and test it, and the move from `@flownet/lib-load-browser-script-url` to `@fnet/load-browser-script-url`. |

Sources synced with it: `src/` (the node).
