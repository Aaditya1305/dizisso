import { readdir, readFile, writeFile, mkdir, rename } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const folder = process.argv[2];
if (!folder) {
  console.error("Uso: npm run cards:import -- /caminho/para/as/cartas");
  process.exit(1);
}
const destination = path.resolve("public/assets/cards");
await mkdir(destination, { recursive: true });
const manifestPath = path.join(destination, "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const candidates = (await readdir(folder))
  .map((file) => ({
    file,
    match: file.match(/^carta[-_ ]?(\d{1,3})\.(webp|png|jpe?g)$/i),
  }))
  .filter((x) => x.match);
if (!candidates.length)
  throw new Error(
    "Nenhuma carta encontrada. Use nomes como carta-001.webp, carta-002.png etc.",
  );
let sourceDescriptions = [];
try {
  const raw = JSON.parse(
    await readFile(path.join(folder, "manifest.json"), "utf8"),
  );
  sourceDescriptions = Array.isArray(raw) ? raw : (raw.cards ?? []);
} catch {}
const seen = new Set();
const staged = [];
// Valida o lote inteiro antes de alterar o manifesto/arquivos do baralho.
for (const { file, match } of candidates) {
  const id = Number(match[1]);
  if (id < 1 || id > 120) throw new Error(`ID fora de 1–120: ${file}`);
  if (seen.has(id)) throw new Error(`Duas imagens para o mesmo ID: ${id}`);
  seen.add(id);
  const source = path.resolve(folder, file);
  const meta = await sharp(source).metadata();
  if (
    !meta.width ||
    !meta.height ||
    meta.width < 400 ||
    meta.height < 600 ||
    Math.abs(meta.width / meta.height - 2 / 3) > 0.06
  )
    throw new Error(`${file}: use carta vertical 2:3, no mínimo 400 × 600.`);
  const name = `carta-${String(id).padStart(3, "0")}.webp`;
  const buffer = await sharp(source)
    .rotate()
    .resize(800, 1200, { fit: "cover", withoutEnlargement: true })
    .webp({ quality: 84 })
    .toBuffer();
  const description = sourceDescriptions.find(
    (x) => Number(String(x.id).replace(/\D/g, "")) === id || x.file === file,
  )?.description;
  staged.push({ id, name, buffer, description });
}
for (const card of staged) {
  await writeFile(path.join(destination, card.name), card.buffer);
  const item = manifest.cards.find((x) => x.id === card.id);
  item.file = card.name;
  if (typeof card.description === "string")
    item.description = card.description.slice(0, 500);
}
manifest.provisional = manifest.cards.some((x) => !x.file);
await writeFile(
  `${manifestPath}.tmp`,
  JSON.stringify(manifest, null, 2) + "\n",
);
await rename(`${manifestPath}.tmp`, manifestPath);
console.log(
  `${staged.length} carta(s) importada(s). ${manifest.cards.filter((x) => x.file).length}/120 ilustrações finais. Os IDs e as regras foram preservados.`,
);
