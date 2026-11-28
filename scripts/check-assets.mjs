import { readFile, stat } from "node:fs/promises";
import sharp from "sharp";
const manifest = JSON.parse(
  await readFile("public/assets/cards/manifest.json", "utf8"),
);
if (
  manifest.cards.length !== 120 ||
  new Set(manifest.cards.map((c) => c.id)).size !== 120
)
  throw new Error("O baralho deve ter 120 IDs únicos.");
for (const card of manifest.cards) {
  if (!Number.isInteger(card.id) || card.id < 1 || card.id > 120)
    throw new Error("ID inválido.");
  if (card.file) {
    if (!/^carta-\d{3}\.webp$/.test(card.file))
      throw new Error("Nome de arquivo inválido.");
    await stat(`public/assets/cards/${card.file}`);
  }
}
const board = await sharp("public/assets/board/tabuleiro-base.webp").metadata();
const pawn = await sharp("public/assets/pawns/peao-base.png").metadata();
if (board.width !== board.height || board.width < 800)
  throw new Error("Tabuleiro deve ser quadrado e ter ao menos 800 px.");
if (!pawn.hasAlpha) throw new Error("Peão precisa de transparência.");
console.log(
  `Assets válidos: tabuleiro ${board.width}px; peão com alpha; ${manifest.cards.length} cartas (${manifest.provisional ? "baralho de ensaio" : "ilustrações finais"}).`,
);
