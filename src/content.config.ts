import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// A project is one Markdown file per language, with the same name in en/ and es/. `figure` picks the drawing in components/Figure.astro.
const projects = defineCollection({
  loader: glob({ pattern: "{en,es}/*.md", base: "./src/content/projects" }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    headline: z.string(),
    summary: z.string(),
    figure: z.enum(["confirm", "staleness", "instruction"]),
    kind: z.string(),
    stack: z.array(z.string()),
    repos: z.array(z.object({ label: z.string(), url: z.url() })),
  }),
});

export const collections = { projects };
