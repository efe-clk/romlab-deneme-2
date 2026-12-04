import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

/** Haberler: src/content/news/<dil>/<slug>.md */
const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    /** Aynı haberin diğer dillerdeki sürümlerini eşleştirir. */
    translationKey: z.string(),
  }),
});

/** Projeler: src/content/projects.yaml */
const projects = defineCollection({
  loader: file("src/content/projects.yaml"),
  schema: z.object({
    name: z.string(),
    url: z.url(),
    status: z.enum(["live", "soon"]),
    tags: z.array(z.string()).default([]),
    description: z.object({ tr: z.string(), en: z.string() }),
  }),
});

/** Uzun metinli sabit sayfalar: src/content/pages/<dil>/<sayfa>.md */
const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({ title: z.string() }),
});

export const collections = { news, projects, pages };
