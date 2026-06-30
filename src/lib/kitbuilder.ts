export interface KitBuilderCategory {
  id: number;
  customData: string;
  listDesignId: number | null;
  imageId: number | null;
  isActive: boolean;
  isHidden: boolean;
  name: string;
  parentId: number | null;
  position: number;
  urlOverride: string;
  urlSlug: string;
  publicTags: string | null;
}

export interface KitBuilderProduct {
  categoryIsActive: boolean;
  categoryName: string;
  categoryPosition: number;
  id: number;
  name: string;
  urlSlug: string;
}

const DISTRIBUTOR_ID = process.env.KITBUILDER_DISTRIBUTOR_ID ?? "135541697";
const API_KEY = process.env.KITBUILDER_API_KEY ?? "2cbaf6e4fa3f4df4a0a1427371eb81f1";
const API_BASE = "https://api.kitbuilder.co.uk";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`KitBuilder API error: ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as T;
}

export async function getCategories(): Promise<KitBuilderCategory[]> {
  const url = `${API_BASE}/Api/Categories?distributorId=${DISTRIBUTOR_ID}&key=${API_KEY}`;
  const categories = await fetchJson<KitBuilderCategory[]>(url);
  return categories.filter((c) => c.isActive && !c.isHidden);
}

export async function getProducts(categoryId: number): Promise<KitBuilderProduct[]> {
  const url = `${API_BASE}/Api/Products?distributorId=${DISTRIBUTOR_ID}&key=${API_KEY}&categoryId=${categoryId}`;
  return fetchJson<KitBuilderProduct[]>(url);
}

export function categoryImageUrl(imageId: number | null): string {
  if (!imageId) return "";
  return `https://storage-public.kitbuilder.co.uk/categories/${imageId}.jpg`;
}

export function productUrl(productId: number): string {
  return `/kit-designer-pro/#/product?productId=${productId}`;
}
