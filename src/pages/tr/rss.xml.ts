import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getNews, newsHref } from "@/lib/news";
import { useT } from "@/i18n/ui";

export async function GET(context: APIContext) {
  const t = useT("tr");
  const news = await getNews("tr");
  return rss({
    title: "romlab.dev — " + t("nav.news"),
    description: t("site.description"),
    site: context.site!,
    customData: "<language>tr</language>",
    items: news.map((n) => ({ title: n.data.title, description: n.data.summary, pubDate: n.data.date, link: newsHref(n) })),
  });
}
