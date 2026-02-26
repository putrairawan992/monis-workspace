export type DeskId = "desk-oak" | "desk-white";
export type ChairId = "chair-ergonomic" | "chair-minimal";

export type AccessoryType = "monitor" | "lamp" | "plant" | "laptop" | "coffee";

export type CatalogItem<TId extends string> = {
  id: TId;
  name: string;
  pricePerMonth: number;
  blurb: string;
};

export const DESKS: CatalogItem<DeskId>[] = [
  {
    id: "desk-oak",
    name: "Oak Desk",
    pricePerMonth: 39,
    blurb: "Warm wood, roomy surface.",
  },
  {
    id: "desk-white",
    name: "White Standing Desk",
    pricePerMonth: 49,
    blurb: "Clean look, extra lift.",
  },
];

export const CHAIRS: CatalogItem<ChairId>[] = [
  {
    id: "chair-ergonomic",
    name: "Ergo Chair",
    pricePerMonth: 25,
    blurb: "All-day comfort.",
  },
  {
    id: "chair-minimal",
    name: "Minimal Chair",
    pricePerMonth: 18,
    blurb: "Simple, light, tidy.",
  },
];

export type AccessoryCatalogItem = {
  type: AccessoryType;
  name: string;
  pricePerMonth: number;
  blurb: string;
  max?: number;
};

export const ACCESSORIES: AccessoryCatalogItem[] = [
  {
    type: "monitor",
    name: "Monitor",
    pricePerMonth: 19,
    blurb: "More pixels, more focus.",
    max: 3,
  },
  {
    type: "lamp",
    name: "Desk Lamp",
    pricePerMonth: 7,
    blurb: "Late-night glow.",
    max: 1,
  },
  {
    type: "plant",
    name: "Plant",
    pricePerMonth: 6,
    blurb: "Greens for the brain.",
    max: 2,
  },
  {
    type: "laptop",
    name: "Laptop Stand",
    pricePerMonth: 5,
    blurb: "Better posture.",
    max: 1,
  },
  {
    type: "coffee",
    name: "Coffee Mug",
    pricePerMonth: 2,
    blurb: "Caffeine holder.",
    max: 1,
  },
];

export function getDesk(id: DeskId) {
  return DESKS.find((d) => d.id === id);
}

export function getChair(id: ChairId) {
  return CHAIRS.find((c) => c.id === id);
}

export function getAccessory(type: AccessoryType) {
  return ACCESSORIES.find((a) => a.type === type);
}

