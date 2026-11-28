import manifest from "../public/assets/cards/manifest.json";

export type CardAsset = {
  id: number;
  file?: string;
  description?: string;
  family?: string;
};
export const CARDS: CardAsset[] = manifest.cards;
export const CARD_IDS = CARDS.map((card) => card.id);
export const provisionalDeck = manifest.provisional;
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
export const cardById = (id: number) => CARDS.find((card) => card.id === id);
