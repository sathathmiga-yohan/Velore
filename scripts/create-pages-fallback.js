import { copyFile } from 'node:fs/promises'

// GitHub Pages serves this shell at missing paths without changing the browser URL.
await copyFile(new URL('../dist/index.html', import.meta.url), new URL('../dist/404.html', import.meta.url))
