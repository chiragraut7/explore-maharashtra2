import type { Metadata } from "next";
import ItemPageClient from "./ItemPageClient";

type Props = {
  params: Promise<{
    category: string;
    id: string;
  }>;
};

async function getData(category: string, id: string) {
  try {
    const listRes = await fetch(
      `https://goexploremaharashtra.in/api/${category}`,
      { cache: "no-store" }
    );

    const listJson = await listRes.json();
    const items = listJson.success ? listJson.data : listJson;

    const item = items.find(
      (i: any) => i.urlId === id || i.id === id
    );

    if (!item) return null;

    const detailRes = await fetch(
      `https://goexploremaharashtra.in/api/${category}/${item.id}`,
      { cache: "no-store" }
    );

    return await detailRes.json();
  } catch {
    return null;
  }
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {

  const { category, id } = await params;

  const data = await getData(category, id);

  const title = `${data?.title}, Maharashtra | Explore Maharashtra`;
  const description =
    data?.overview?.[0] ||
    `Travel guide for ${title} Maharashtra`;

  const image = data?.bannerImage
    ? `https://www.goexploremaharashtra.in${data.bannerImage}`
    : undefined;

  const url =
    `https://www.goexploremaharashtra.in/${category}/${id}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      images: image ? [image] : [],
      type: "article",
      siteName: "Go Explore Maharashtra",
    },
  };
}

export default async function Page({ params }: Props) {
  const resolved = await params;

  return <ItemPageClient params={resolved} />;
}