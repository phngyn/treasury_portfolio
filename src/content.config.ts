import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/case-studies" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    company: z.string(),
    role: z.string(),
    period: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    summary: z.string(),
    capabilities: z.array(z.string()),
    systems: z.array(z.string()),
    metrics: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
      }),
    ),
  }),
});

export const collections = { caseStudies };
