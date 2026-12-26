import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const technical = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/technical" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    tag: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const other = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/other" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.coerce.date(),
      tag: z.string().optional(),
      // Path relative to the markdown file, e.g. ./images/cover.jpg
      cover: image().optional(),
      coverAlt: z.string().default(""),
      draft: z.boolean().default(false),
    }),
});

export const collections = { technical, other };
