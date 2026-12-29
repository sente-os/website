import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

/** The chapters of Knowledge's documents: their titles and order are in content/knowledge.ts. */
export const collections = {
  knowledge: defineCollection({ loader: glob({ base: "./src/content/knowledge", pattern: "*/*.mdx" }) }),
};
