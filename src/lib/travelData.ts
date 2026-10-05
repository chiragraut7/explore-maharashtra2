import { promises as fs } from "fs";
import path from "path";

import { CATEGORIES } from './site';

const dataRoot = path.join(process.cwd(), "public", "data");

export async function getCategoryItems(category: string): Promise<any[]> {
  if (!(CATEGORIES as readonly string[]).includes(category)) return [];
  try {
    const categoryPath = path.join(dataRoot, category);
    const files = await fs.readdir(categoryPath);
    const records = await Promise.all(
      files
        .filter((file) => file.endsWith(".json") && file !== "index.json")
        .map(async (file) => {
          try {
            const parsed = JSON.parse(await fs.readFile(path.join(categoryPath, file), "utf-8"));
            return Array.isArray(parsed) ? parsed : [parsed];
          } catch {
            return [];
          }
        })
    );

    return records.flat();
  } catch {
    return [];
  }
}

export async function getTravelItem(category: string, id: string): Promise<any | null> {
  const items = await getCategoryItems(category);
  const item = items.find((entry) => entry.urlId === id || entry.id === id);
  return item ?? null;
}