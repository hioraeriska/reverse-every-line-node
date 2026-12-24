import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const name = readdirSync(process.env.MAKEFUN_INPUT_DIR)[0]
const text = readFileSync(process.env.MAKEFUN_INPUT_DIR + '/' + name, 'utf8')
writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + name.replace('.in', '.out'), text.split('\n').map((line) => Array.from(line).reverse().join('')).join('\n') + (text && !text.endsWith('\n') ? '\n' : ''))
