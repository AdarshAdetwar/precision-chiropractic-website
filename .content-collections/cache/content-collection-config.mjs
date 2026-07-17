// content-collections.ts
import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import { z } from "zod";
var blogCollection = defineCollection({
  name: "blogs",
  directory: "content/blog",
  include: "**/*.mdx",
  schema: z.object({
    content: z.string(),
    title: z.string(),
    description: z.string(),
    date: z.string(),
    category: z.string(),
    coverImage: z.string(),
    author: z.string(),
    keywords: z.array(z.string()),
    relatedService: z.string(),
    readingTime: z.string().optional()
  }),
  transform: async (document, context) => {
    const body = await compileMDX(context, document);
    return {
      ...document,
      body
    };
  }
});
var content_collections_default = defineConfig({
  content: [blogCollection],
  cache: "none"
});
export {
  content_collections_default as default
};
