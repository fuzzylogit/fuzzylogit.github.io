import { getCollection, type CollectionEntry } from "astro:content";

export type Section = "technical" | "other";

/** Published posts in a section, newest first. Drafts show only in `astro dev`. */
export async function getPosts<S extends Section>(section: S) {
  const posts = (await getCollection(
    section,
    ({ data }) => import.meta.env.DEV || !data.draft,
  )) as CollectionEntry<S>[];
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
export const shortDate = (d: Date) =>
  d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
export const longDate = (d: Date) =>
  d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
