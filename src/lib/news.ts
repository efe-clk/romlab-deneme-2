import { getCollection, type CollectionEntry } from "astro:content";
import { routes, type Lang } from "@/i18n/ui";

/** id biçimi: "tr/romlab-yayinda" → dil ve kısa ad */
export const newsLang = (n: CollectionEntry<"news">) => n.id.split("/")[0] as Lang;
export const newsSlug = (n: CollectionEntry<"news">) => n.id.split("/").slice(1).join("/");
export const newsHref = (n: CollectionEntry<"news">) => `${routes[newsLang(n)].news}${newsSlug(n)}/`;

export async function getNews(lang: Lang) {
  return (await getCollection("news", (n) => newsLang(n) === lang))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Aynı haberin diğer dildeki sürümü (yoksa o dilin haber listesi). */
export async function translationHref(entry: CollectionEntry<"news">, target: Lang) {
  const match = (await getCollection("news")).find(
    (n) => newsLang(n) === target && n.data.translationKey === entry.data.translationKey,
  );
  return match ? newsHref(match) : routes[target].news;
}
