# swite-plugin-vue

> Vue 3 SFC support for [Swite](https://github.com/kibologic/swite) — the SwissJS build tool.

**Status: In development.** This package is a stub. Star the repo to follow progress.

## What it will do

- Transform `.vue` Single File Components via `@vue/compiler-sfc`
- Enable Vue 3 HMR in the Swite dev server
- Support `<script setup lang="ts">` and `<style scoped>`

## Planned usage

```js
import { createServer } from '@kibologic/swite';
import { vuePlugin } from 'swite-plugin-vue';

const server = await createServer({
  plugins: [vuePlugin()],
});
```

## Related

- [Swite](https://github.com/kibologic/swite) — the build tool
- [SwissJS](https://github.com/kibologic/swiss-lib) — the primary framework for Swite
- [swite-plugin-react](https://github.com/kibologic/swite-plugin-react) — React support
