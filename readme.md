# @fnet/load-browser-script-url

> **New name.** From version 0.2.4, this package is published as `@fnet/load-browser-script-url`. The old name, `@flownet/lib-load-browser-script-url`, stays on npm (last version 0.2.3) and gets no more updates.

A browser Flownet node that dynamically appends a `<script>` element to `document.head` and resolves when it loads.

```js
import loadScriptUrl from '@fnet/load-browser-script-url';

const { scriptTag } = await loadScriptUrl({
  src: 'https://example.com/sdk.js',
  id: 'example-sdk',
  async: true,
  exists: () => Boolean(window.ExampleSDK),
});
```

| Input | Purpose |
|---|---|
| `src` | Required string URL assigned to `script.src` |
| `id` | Optional string `id`; if `<script id="...">` already exists with a `src`, resolves immediately with `{ scriptTag }` |
| `exists` | Optional `() => boolean` guard; resolves immediately with `{ message: 'Script already exists' }` when truthy |
| `defer` | Optional boolean assigned to `script.defer` |
| `async` | Optional boolean assigned to `script.async` |
| `attrs` | Optional object of extra properties assigned directly to `scriptTag` |

## Build and test

```sh
fnode build
bun test test
```
