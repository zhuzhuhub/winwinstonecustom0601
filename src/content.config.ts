import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const products = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/products"
  }),
  schema: z.any()
});

const blog = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/blog"
  }),
  schema: z.object({

    // Basic article information
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    // Two-level article classification
    category: z.string(),

    topic: z.enum([
      "Stone Materials",
      "Products & Applications",
      "Craftsmanship & Manufacturing",
      "Stone Care & Surface Finishes",
      "Sourcing & Buying Guides"
    ]),

    // Article display
    featuredImage: z.string(),
    featured: z.boolean().optional(),

    // SEO keywords
    tags: z.array(z.string()).optional(),

    // Article summary
    summary: z.array(
      z.union([
        z.string(),
        z.object({
          text: z.string(),
          anchor: z.string().optional()
        })
      ])
    ).optional(),

    // FAQ
    faq: z.array(
      z.object({
        question: z.string(),
        answer: z.string()
      })
    ).optional(),

    // Related resources
    relatedResources: z.array(
      z.object({
        title: z.string(),
        url: z.string()
      })
    ).optional()

  })
});

export const collections = {
  products,
  blog
};
