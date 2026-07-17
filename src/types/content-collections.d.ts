declare module "content-collections" {
  export function defineCollection(config: unknown): unknown;
  export function defineConfig(config: unknown): unknown;

  export const allBlogs: Array<{
    title: string;
    description: string;
    date: string;
    category: string;
    coverImage: string;
    author: string;
    keywords: string[];
    relatedService?: string;
    readingTime?: string;
    content: string;
    body: string;
    _meta: { path: string };
  }>;
}
