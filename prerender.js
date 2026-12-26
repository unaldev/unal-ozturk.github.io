// Last step of `npm run build`: draws the page once with React and saves the HTML in dist/index.html,
// so visitors, search engines and link previews get the text without waiting for JavaScript.
import { readFile, writeFile } from 'node:fs/promises'
import { render } from './node_modules/.prerender/entry-server.js'

const file = 'dist/index.html'
const empty = '<div id="root"></div>'
const page = await readFile(file, 'utf8')
if (!page.includes(empty)) throw new Error(`${file} has no ${empty}`)
await writeFile(file, page.replace(empty, () => `<div id="root">${render()}</div>`))
