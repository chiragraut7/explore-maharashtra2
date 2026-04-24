import type { Metadata } from "next";
import ItemPageClient from "./ItemPageClient";

type Props = {
  params: Promise<{
    category: string;
    id: string;
  }>;
};

// ✅ SAFE API (mapping urlId → id)
async function getData(category: string, id: string) {
  try {
    const listRes = await fetch(
      `https://www.goexploremaharashtra.in/api/${category}`,
      { cache: "force-cache" }
    );

    const listJson = await listRes.json();
    const items = listJson.success ? listJson.data : listJson;

    const item = items.find(
      (i: any) => i.urlId === id || i.id === id
    );

    if (!item) return null;

    const detailRes = await fetch(
      `https://www.goexploremaharashtra.in/api/${category}/${item.id}`,
      { cache: "force-cache" }
    );

    return await detailRes.json();
  } catch {
    return null;
  }
}
 
// ✅ SEO
export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {

  const resolvedParams = await params; // 🔥 IMPORTANT

  const category = resolvedParams.category;
  const id = resolvedParams.id;

  const data = await getData(category, id);

  const name =
    data?.title ||
    id?.replace(/-/g, " ") ||
    "Explore Maharashtra";

  return {
    title: `${name}, Maharashtra | Explore Maharashtra`,
    description:
      data?.overview?.[0] ||
      `Travel guide for ${name}, Maharashtra`,
  };
}

// ✅ PAGE 
export default async function Page({ params }: Props) {

  const resolvedParams = await params; // 🔥 IMPORTANT

  const data = await getData(
    resolvedParams.category,
    resolvedParams.id
  );

  return (
    <ItemPageClient
      params={resolvedParams}
      data={data}
    />
  );
}