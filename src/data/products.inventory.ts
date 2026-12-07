import type { Product } from "../types";
import { categories } from "./categories";
import productManifest from "./products.json";

interface RawProduct {
  id: string;
  name: string;
  category: string;
  displayOrder: number;
  price: number | null;
  originalPrice?: number | null;
  description: string;
  images: string[];
  available: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
}

const categoryProductFiles = import.meta.glob<RawProduct[]>("./products/*.json", {
  eager: true,
  import: "default",
});

const toSlug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const toProduct = (raw: RawProduct): Product => {
  const category = categories.find((c) => c.name.toLowerCase() === raw.category.toLowerCase());
  if (!category) throw new Error(`Product category JSON: unknown category "${raw.category}" on ${raw.id}`);
  return {
    id: raw.id,
    slug: toSlug(raw.name),
    name: raw.name,
    category: category.slug,
    price: raw.price,
    originalPrice: raw.originalPrice,
    description: raw.description,
    images: raw.images,
    availability: raw.available ? "in-stock" : "out-of-stock",
    featured: false,
    newArrival: raw.newArrival ?? false,
    bestseller: raw.bestseller,
  };
};

/**
 * ACTUAL INVENTORY – edit the category JSON files in src/data/products/.
 * Register category files in src/data/products.json.
 */
const rawProducts = productManifest.categories.flatMap(({ name, file }) => {
  const categoryProducts = categoryProductFiles[file];
  if (!categoryProducts) throw new Error(`products.json: category file "${file}" was not found`);
  if (categoryProducts.some((product) => product.category !== name)) {
    throw new Error(`products.json: category file "${file}" contains a product outside "${name}"`);
  }
  return categoryProducts;
}).sort((a, b) => a.displayOrder - b.displayOrder);

export const inventory: Product[] = rawProducts.map(toProduct);
