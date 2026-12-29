import data from "@/public/menu.json";

/** One row of public/menu.json, the only source for names and prices. */
export type MenuItem = {
  category: string;
  name: string;
  description: string;
  price: number;
  soldOut: boolean;
  image: string | null;
};

/** What the site shows. "(12 oz)" and "(16 oz)" rows become one product. */
export type Product = {
  id: string;
  name: string;
  category: string;
  note: string;
  /** Always at least one. `label` is null when the item has no size. */
  sizes: { label: string | null; price: number; soldOut: boolean; image: string | null }[];
};

export const menu: MenuItem[] = data;

const SIZE = /\s*\((\d+ oz)\)$/;

function toProducts(items: MenuItem[]): Product[] {
  const products = new Map<string, Product>();
  for (const item of items) {
    const size = item.name.match(SIZE)?.[1] ?? null;
    const name = item.name.replace(SIZE, "");
    const id = `${item.category}/${name}`;
    const variant = {
      label: size,
      price: item.price,
      soldOut: item.soldOut,
      image: item.image && `/${item.image}`,
    };
    const existing = products.get(id);
    if (existing && size) existing.sizes.push(variant);
    else
      products.set(id, {
        id,
        name,
        category: item.category,
        note: item.description,
        sizes: [variant],
      });
  }
  return [...products.values()];
}

export const products = toProducts(menu);

export const hasPhoto = (p: Product) => p.sizes.some((s) => s.image);
export const isSoldOut = (p: Product) => p.sizes.every((s) => s.soldOut);
export const peso = (n: number) => `₱${n}`;

export const tabs = [
  { label: "Matcha", categories: ["Matcha Series"] },
  { label: "Coffee", categories: ["Iced Coffee", "Hot Coffee"] },
  { label: "Non-Coffee", categories: ["Non-Coffee", "Soda Pop", "Tea"] },
  { label: "Frappes & Pudding", categories: ["Frappe Series", "Banana Pudding Series"] },
  { label: "Meals", categories: ["Pasta", "Rice Bowls", "Unli Rice", "Short Order"] },
  { label: "Snacks", categories: ["Snacks", "Flavored Wings"] },
  { label: "Sweets", categories: ["Waffles", "Dessert", "Pastry"] },
];

/** Exact names from menu.json for the "A few to start with" row. */
const FAVORITES = [
  "Matcha Iced (16 oz)",
  "Strawberry Matcha (16 oz)",
  "Pistachio Iced Latte",
  "Biscoff Waffle",
  "Iced Matcha Pudding",
  "Carbonara",
];

export type Pick = { product: Product; size: number };

/** Finds the product and size index for an exact menu.json name. */
export function findPick(name: string): Pick | null {
  const size = name.match(SIZE)?.[1] ?? null;
  const base = name.replace(SIZE, "");
  const product = products.find((p) => p.name === base);
  if (!product) return null;
  const index = product.sizes.findIndex((s) => s.label === size);
  return index < 0 ? null : { product, size: index };
}

export const favorites = FAVORITES.map(findPick).filter((p): p is Pick => p !== null);

export const moods = [
  { id: "energy", label: "Need energy", hint: "Coffee, iced or hot", categories: ["Iced Coffee", "Hot Coffee"] },
  { id: "sweet", label: "Something sweet", hint: "Waffles, pudding, frappes", categories: ["Waffles", "Banana Pudding Series", "Frappe Series"] },
  { id: "hungry", label: "Really hungry", hint: "Pasta, rice and snacks", categories: ["Pasta", "Rice Bowls", "Unli Rice", "Snacks"] },
  { id: "chill", label: "Keep it chill", hint: "Matcha, milk and soda", categories: ["Matcha Series", "Non-Coffee", "Soda Pop"] },
] as const;

export type Mood = (typeof moods)[number];

/** Items a mood can land on: must have a photo and be available. */
export const moodItems = (mood: Mood) =>
  menu.filter(
    (i) => i.image && !i.soldOut && (mood.categories as readonly string[]).includes(i.category),
  );

/**
 * The matcha cups are cut out on white with a lot of space around them.
 * These tidy the framing so every cup sits at about the same size.
 */
const CUTOUT_ZOOM: Record<string, number> = {
  "blue-berry": 1.12,
  strawberry: 1.2,
  "cheesy-mango": 1.36,
  ube: 1.3,
  oreo: 1.55,
};

export function cutoutZoom(src: string): number | null {
  if (!src.includes("/matcha-series/")) return null;
  const key = Object.keys(CUTOUT_ZOOM).find((k) => src.includes(`/${k}-`));
  return key ? CUTOUT_ZOOM[key] : 1.25;
}
