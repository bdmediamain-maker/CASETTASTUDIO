/**
 * Harvest immagini Casettastudio (content inventory §5.1).
 *
 * Per ogni scheda progetto (22) fetcha l'HTML live, estrae gli IMAGE_ID CDN in
 * ordine documento, ricostruisce l'URL originale (transf=none) e scarica in
 *   src/assets/projects/<slug>/NN.jpg        (intro = 01, poi gallery)
 *   src/assets/projects/<slug>/cantiere/NN.jpg (ultime `cantiereCount`)
 *
 * Ritratti team (5) scaricati da IMAGE_ID noti (§3.3) → src/assets/team/<slug>.jpg
 *
 * Ogni ID è validato dal download stesso: un 404 segnala un refuso (§5.1 nota).
 */
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const ASSETS = path.join(ROOT, "src", "assets");
const SITE = "https://www.casettastudio.it";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";

// asset globali da ignorare (logo header — appare su ogni pagina)
const GLOBAL_SKIP = new Set(["i7358a160dea9446a"]);

const CDN_RE =
  /image\.jimcdn\.com\/app\/cms\/image\/transf\/[^"' )]*?\/image\/(i[0-9a-f]+)\/version\/(\d+)\/image\.(\w+)/g;

const projects = [
  { slug: "casa-la", legacy: "casa-la", gallery: 6, cantiere: 8 },
  { slug: "casa-pe", legacy: "casa-pe", gallery: 9, cantiere: 0 },
  { slug: "casa-in-crescita", legacy: "casa-b", gallery: 7, cantiere: 0 },
  { slug: "shop-store-megastore", legacy: "hm", gallery: 8, cantiere: 0 },
  { slug: "casa-4m", legacy: "casa-4m", gallery: 5, cantiere: 6 },
  { slug: "casa-zeno", legacy: "casa-zeno", gallery: 7, cantiere: 0 },
  { slug: "ristorante-gran-can", legacy: "ristorante-gran-can", gallery: 4, cantiere: 0 },
  { slug: "casa-va", legacy: "casa-va", gallery: 10, cantiere: 0 },
  { slug: "casa-del-gentiluomo", legacy: "gents-apartment", gallery: 6, cantiere: 0 },
  { slug: "casette-fronte-lago", legacy: "casette-fronte-lago", gallery: 1, cantiere: 0 },
  { slug: "casa-a2", legacy: "casa2", gallery: 11, cantiere: 0 },
  { slug: "scuola-dell-infanzia-vr", legacy: "scuola-dell-infanzia-vr", gallery: 7, cantiere: 0 },
  { slug: "calzedonia-office-moscow", legacy: "calzedonia-office", gallery: 6, cantiere: 0 },
  { slug: "casa-marchetto", legacy: "casa-m", gallery: 4, cantiere: 0 },
  { slug: "centro-pastorale-vr", legacy: "centro-pastorale-vr", gallery: 4, cantiere: 0 },
  { slug: "casa-a1", legacy: "casa1", gallery: 9, cantiere: 0 },
  { slug: "casa-tb", legacy: "casa-tb", gallery: 8, cantiere: 8 },
  { slug: "casine-con-bottega", legacy: "casine-con-bottega", gallery: 9, cantiere: 0 },
  { slug: "ongarine-caffe", legacy: "ongarine-caffe", gallery: 4, cantiere: 0 },
  { slug: "toelettatura-deltaplano", legacy: "toelettatura", gallery: 9, cantiere: 0 },
  { slug: "casa-occhi-blu", legacy: "blue-eyes-apartment", gallery: 8, cantiere: 0 },
  { slug: "casa-p", legacy: "casa-p", gallery: 9, cantiere: 0 },
];

const team = [
  { slug: "federica-de-gobbi", id: "ida01b9c82e775fc9", v: "1586266501" },
  { slug: "elisa-pippa", id: "i3e18465488f92a04", v: "1586266492" },
  { slug: "stefania-scamperle", id: "i42a03bedc1c02fce", v: "1586266496" },
  { slug: "nicolo-nigri", id: "i6dfbde7c693bbd89", v: "1586266505" },
  { slug: "beatrice-gobbetti", id: "ice4db591b85ec93a", v: "1764755640" },
];

function originalUrl(id, version, ext) {
  return `https://image.jimcdn.com/app/cms/image/transf/none/path/sd8e656df39fedb74/image/${id}/version/${version}/image.${ext}`;
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

function extractOrdered(html) {
  const seen = new Set();
  const out = [];
  for (const m of html.matchAll(CDN_RE)) {
    const [, id, version, ext] = m;
    if (GLOBAL_SKIP.has(id) || seen.has(id)) continue;
    seen.add(id);
    out.push({ id, version, ext });
  }
  return out;
}

const pad = (n) => String(n).padStart(2, "0");
const manifest = [];

async function harvestProject(p) {
  const url = `${SITE}/progetti-1/${p.legacy}/`;
  let html;
  try {
    html = await fetchText(url);
  } catch (e) {
    console.error(`  ✗ FETCH ${p.slug}: ${e.message}`);
    return;
  }
  const imgs = extractOrdered(html);
  const dir = path.join(ASSETS, "projects", p.slug);
  const cantiereDir = path.join(dir, "cantiere");
  await mkdir(dir, { recursive: true });

  // split: intro = [0], cantiere = ultime cantiereCount, gallery = resto
  const cantiereN = p.cantiere > 0 ? Math.min(p.cantiere, Math.max(0, imgs.length - 1)) : 0;
  const mainImgs = cantiereN > 0 ? imgs.slice(0, imgs.length - cantiereN) : imgs;
  const cantiereImgs = cantiereN > 0 ? imgs.slice(imgs.length - cantiereN) : [];

  let ok = 0;
  for (let i = 0; i < mainImgs.length; i++) {
    const { id, version, ext } = mainImgs[i];
    const dest = path.join(dir, `${pad(i + 1)}.${ext}`);
    try {
      if (!existsSync(dest)) await download(originalUrl(id, version, ext), dest);
      ok++;
    } catch (e) {
      console.error(`  ✗ ${p.slug}/${pad(i + 1)}: ${e.message}`);
    }
  }
  if (cantiereImgs.length) await mkdir(cantiereDir, { recursive: true });
  for (let i = 0; i < cantiereImgs.length; i++) {
    const { id, version, ext } = cantiereImgs[i];
    const dest = path.join(cantiereDir, `${pad(i + 1)}.${ext}`);
    try {
      if (!existsSync(dest)) await download(originalUrl(id, version, ext), dest);
      ok++;
    } catch (e) {
      console.error(`  ✗ ${p.slug}/cantiere/${pad(i + 1)}: ${e.message}`);
    }
  }
  const expected = 1 + p.gallery + p.cantiere;
  const flag = imgs.length === expected ? "✓" : `≠ (atteso ${expected})`;
  console.log(
    `  ${flag} ${p.slug}: ${imgs.length} img (gallery ${mainImgs.length - 1}, cantiere ${cantiereImgs.length})`,
  );
  manifest.push({ slug: p.slug, found: imgs.length, expected, ok });
}

async function harvestTeam() {
  const dir = path.join(ASSETS, "team");
  await mkdir(dir, { recursive: true });
  for (const t of team) {
    const dest = path.join(dir, `${t.slug}.jpg`);
    try {
      if (!existsSync(dest)) await download(originalUrl(t.id, t.v, "jpg"), dest);
      console.log(`  ✓ team/${t.slug}`);
    } catch (e) {
      console.error(`  ✗ team/${t.slug}: ${e.message}`);
    }
  }
}

console.log("→ Team portraits");
await harvestTeam();
console.log("\n→ Progetti (22)");
for (const p of projects) {
  await harvestProject(p);
}

await writeFile(
  path.join(ROOT, "scripts", "harvest-manifest.json"),
  JSON.stringify(manifest, null, 2),
);
const totalOk = manifest.reduce((s, m) => s + m.ok, 0);
const mismatches = manifest.filter((m) => m.found !== m.expected);
console.log(`\n✓ Scaricate ${totalOk} immagini progetto + 5 ritratti.`);
if (mismatches.length) {
  console.log(`⚠ ${mismatches.length} schede con conteggio ≠ atteso:`);
  mismatches.forEach((m) =>
    console.log(`   ${m.slug}: trovate ${m.found}, attese ${m.expected}`),
  );
}
