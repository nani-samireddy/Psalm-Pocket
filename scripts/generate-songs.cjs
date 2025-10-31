// Generates one MDX page per song under app/songs/<slug>/page.mdx
// and a _meta.json to power Nextra sidebar labels.

const fs = require('fs');
const path = require('path');

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function asString(v) {
  return typeof v === 'string' ? v : v == null ? '' : String(v);
}

function makeFrontmatterTitle(obj, slug) {
  const en = asString(obj.english_title).trim();
  const te = asString(obj.telugu_title).trim();
  return en || te || slug;
}

const escTL = (s) => asString(s).replace(/[`\\]/g, '\\$&').replace(/\$\{/g, '\\${');

function buildTsx(slug, song) {
  const title = makeFrontmatterTitle(song, slug);
  const teluguTitle = asString(song.telugu_title);
  const englishTitle = asString(song.english_title);
  const teluguLyrics = escTL(song.telugu_lyrics);
  const englishLyrics = escTL(song.english_lyrics);

  return `import SongActions from '@/components/SongActions'

export const metadata = {
  title: ${JSON.stringify(title)}
}

export default function SongPage() {
  const teluguTitle = ${JSON.stringify(teluguTitle)}
  const englishTitle = ${JSON.stringify(englishTitle)}
  const teluguLyrics = \
\`${teluguLyrics}\`
  const englishLyrics = \
\`${englishLyrics}\`

  return (
    <div style={{ padding: '1rem' }}>
      <SongActions title={${JSON.stringify(title)}} teluguLyrics={teluguLyrics} englishLyrics={englishLyrics} />
      <h1>{${JSON.stringify(title)}}</h1>

      <h2>Telugu</h2>
      <p><strong>Title:</strong> {teluguTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{teluguLyrics}</pre>

      <h2>English</h2>
      <p><strong>Title:</strong> {englishTitle || '—'}</p>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{englishLyrics}</pre>
    </div>
  )
}
`;
}

function main() {
  const root = path.resolve(__dirname, '..');
  const dataPath = path.join(root, 'songs_data.json');
  const outBase = path.join(root, 'app', 'songs');
  if (!fs.existsSync(dataPath)) {
    console.error('songs_data.json not found at', dataPath);
    process.exit(1);
  }
  const raw = fs.readFileSync(dataPath, 'utf8');
  const songs = JSON.parse(raw);
  ensureDir(outBase);

  const meta = {};
  meta.index = 'All Songs';
  const used = new Map();
  const sanitize = (s) => s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // remove combining marks
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/--+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64) || 'song';
  const uniquify = (s) => {
    let base = s || 'song';
    let candidate = base;
    let i = 2;
    while (used.has(candidate)) candidate = `${base}-${i++}`;
    used.set(candidate, true);
    return candidate;
  };
  let count = 0;
  for (const [rawSlug, song] of Object.entries(songs)) {
    const safe = uniquify(sanitize(String(rawSlug)));
    const dir = path.join(outBase, safe);
    ensureDir(dir);
    const tsx = buildTsx(safe, song);
    // Remove any old MDX page if exists
    const oldMdx = path.join(dir, 'page.mdx');
    if (fs.existsSync(oldMdx)) fs.rmSync(oldMdx, { force: true });
    fs.writeFileSync(path.join(dir, 'page.tsx'), tsx, 'utf8');
    meta[safe] = makeFrontmatterTitle(song, safe);
    count++;
  }
  // Write Nextra v4-compatible meta as TS module
  const metaTs = `export default ${JSON.stringify(meta, null, 2)} as const\n`;
  const metaJsonPath = path.join(outBase, '_meta.json');
  if (fs.existsSync(metaJsonPath)) fs.rmSync(metaJsonPath, { force: true });
  fs.writeFileSync(path.join(outBase, '_meta.ts'), metaTs, 'utf8');

  // Ensure top-level meta links to songs folder
  const appMetaTsPath = path.join(root, 'app', '_meta.ts');
  if (!fs.existsSync(appMetaTsPath)) {
    const topMeta = {
      index: 'Home',
      songs: 'Songs'
    };
    fs.writeFileSync(appMetaTsPath, `export default ${JSON.stringify(topMeta, null, 2)} as const\n`, 'utf8');
  }

  console.log(`Generated ${count} song pages under app/songs/*/page.tsx`);
}

main();
