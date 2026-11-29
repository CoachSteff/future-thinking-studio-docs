// Checks every relative link and image in the guide's Markdown: the file must exist, and a #anchor must match a
// heading in that file (GitHub's anchor rules). External links (http, https, mailto) are not fetched.
//
//   node scripts/check-links.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function markdownFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name.startsWith('.') || name === 'node_modules') return [];
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return name.endsWith('.md') ? [path] : [];
  });
}

/** Code blocks and inline code hold examples, not links. */
const stripCode = (text) => text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');

/** GitHub's heading anchors: lower case, punctuation dropped, spaces to dashes, duplicates numbered. */
function anchorsOf(file) {
  const seen = new Map();
  const anchors = new Set();
  for (const line of stripCode(readFileSync(file, 'utf8')).split('\n')) {
    const m = /^#{1,6}\s+(.*)$/.exec(line);
    if (!m) continue;
    const text = m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_]/g, '');
    let slug = text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
    const n = seen.get(slug) ?? 0;
    seen.set(slug, n + 1);
    if (n > 0) slug = `${slug}-${n}`;
    anchors.add(slug);
  }
  return anchors;
}

const problems = [];
let checked = 0;
for (const file of markdownFiles(ROOT)) {
  const text = stripCode(readFileSync(file, 'utf8'));
  for (const m of text.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    const target = m[1];
    if (/^(https?:|mailto:)/.test(target)) continue;
    checked++;
    const [path, anchor] = target.split('#');
    const dest = path ? resolve(dirname(file), decodeURI(path)) : file;
    const where = relative(ROOT, file);
    if (!existsSync(dest)) {
      problems.push(`${where}: missing file ${target}`);
      continue;
    }
    if (anchor && dest.endsWith('.md') && !anchorsOf(dest).has(anchor)) {
      problems.push(`${where}: missing anchor ${target}`);
    }
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} broken of ${checked} links checked.`);
  process.exit(1);
}
console.log(`All ${checked} relative links and images are fine.`);
