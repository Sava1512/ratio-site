import fs from 'node:fs';
import path from 'node:path';

const rawBase = process.env.ASTRO_BASE || '';
const base = rawBase.replace(/\/+$/, '');
if (!base || base === '') {
  console.log('No ASTRO_BASE set; skipping subpath rewrite.');
  process.exit(0);
}

const distDir = path.resolve(process.cwd(), 'dist');
const prefix = `${base}/`;

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const attrRe = /\b(href|src)=("|')\/(?!\/)([^"']*)\2/g;
let touched = 0;

for (const file of walk(distDir)) {
  const before = fs.readFileSync(file, 'utf8');
  const after = before.replace(attrRe, (match, attr, quote, rest) => {
    if (rest.startsWith(base.slice(1) + '/') || rest === base.slice(1)) return match;
    return `${attr}=${quote}${prefix}${rest}${quote}`;
  });
  if (after !== before) {
    fs.writeFileSync(file, after, 'utf8');
    touched++;
  }
}

// Add .nojekyll for GitHub Pages so /_astro/ assets are served directly
fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
console.log(`Rewrote root-relative paths with base "${base}" across ${touched} HTML files.`);
