// Runs before every build. Saves the database content, and small copies of the project images, into
// the site so pages show right away instead of waiting for Supabase. If the database can't be reached,
// the build still works: pages load their data when they open.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
// Both are in .gitignore
const dataFile = path.join(root, 'src/data/siteData.generated.json');
const imageDir = path.join(publicDir, 'assets/projects');

const IMAGE_WIDTHS = [640, 1200];
const GITHUB_USERNAME = 'Tetsuuya';

const { VITE_SUPABASE_URL: url, VITE_SUPABASE_ANON_KEY: key } = loadEnv('production', root, 'VITE_');

const get = async (address, headers) => {
  const res = await fetch(address, { headers, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${res.status} from ${address}`);
  return res;
};

const getTable = async (query) =>
  (await get(`${url.replace(/\/$/, '')}/rest/v1/${query}`, { apikey: key, Authorization: `Bearer ${key}` })).json();

const getContributions = async () => {
  const json = await (await get(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`)).json();
  return json?.total?.lastYear ?? null;
};

const readImage = async (address) => {
  if (/^https?:/.test(address)) return Buffer.from(await (await get(address)).arrayBuffer());
  const file = path.join(publicDir, decodeURIComponent(address));
  if (!file.startsWith(publicDir + path.sep)) throw new Error('outside the public folder');
  return fs.readFile(file);
};

// Saves WebP copies and returns what <img> needs to use them
const saveImage = async (address) => {
  const original = await readImage(address);
  const { width, format } = await sharp(original).metadata();
  if (format === 'svg' || format === 'gif') return null;

  const widths = new Set(IMAGE_WIDTHS.map((w) => Math.min(w, width)));
  const copies = [];
  for (const w of widths) {
    const webp = await sharp(original).resize({ width: w }).webp({ quality: 80 }).toBuffer();
    const name = `${createHash('sha256').update(webp).digest('hex').slice(0, 12)}-${w}.webp`;
    await fs.writeFile(path.join(imageDir, name), webp);
    copies.push({ src: `/assets/projects/${name}`, width: w, before: original.length, size: webp.length });
  }
  return copies;
};

await fs.rm(dataFile, { force: true });
await fs.rm(imageDir, { recursive: true, force: true });

if (!url || !key) {
  console.log('Site data: no Supabase keys, so pages will load their data when they open.');
} else {
  try {
    const [projects, techStack, experience, contributions] = await Promise.all([
      getTable('projects?select=*&order=updated_at.desc'),
      getTable('tech_stack?select=*&order=id.asc'),
      getTable('experience?select=*&order=id.desc'),
      getContributions().catch(() => null),
    ]);

    await fs.mkdir(imageDir, { recursive: true });
    const images = {};
    let before = 0;
    let after = 0;
    for (const address of new Set(projects.map((p) => p.image).filter(Boolean))) {
      try {
        const copies = await saveImage(address);
        if (!copies) continue;
        const largest = copies.at(-1);
        images[address] = { src: largest.src, srcSet: copies.map((c) => `${c.src} ${c.width}w`).join(', ') };
        before += largest.before;
        after += largest.size;
      } catch (err) {
        console.warn(`Site data: kept the original of ${address} (${err.message})`);
      }
    }

    await fs.writeFile(dataFile, JSON.stringify({ projects, techStack, experience, contributions, images }));
    const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
    console.log(
      `Site data: saved ${projects.length} projects, ${techStack.length} tools and ${experience.length} jobs. Images: ${kb(before)} to ${kb(after)}.`
    );
  } catch (err) {
    console.warn(`Site data: couldn't reach the database, so pages will load their data when they open. (${err.message})`);
  }
}
