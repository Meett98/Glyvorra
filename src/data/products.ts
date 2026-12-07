import { inventory } from "./products.inventory";
import type { Product } from "../types";

export const products: Product[] = inventory.filter((product) => product.availability !== "out-of-stock");

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const newArrivals = () => products.filter((p) => p.newArrival);
