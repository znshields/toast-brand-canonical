// Fails when tokens/tokens.css's first :root block differs from tokens/brand-tokens.css's (DESIGN.md §8).
import { readFileSync } from 'fs';
const root = f => { const c = readFileSync(new URL('../tokens/' + f, import.meta.url), 'utf8'); const a = c.indexOf(':root'); const b = c.indexOf('}', a);
  return Object.fromEntries([...c.slice(a, b).replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(m => [m[1], m[2].trim()])); };
const x = root('tokens.css'), y = root('brand-tokens.css');
const diff = [...new Set([...Object.keys(x), ...Object.keys(y)])].filter(k => x[k] !== y[k]);
if (diff.length) { console.error('token mismatch:', diff.map(k => `${k}: ${x[k]} vs ${y[k]}`).join('; ')); process.exit(1); }
console.log('tokens.css matches brand-tokens.css:', Object.keys(x).length, 'variables');
