import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { CaseFrontmatterSchema, EarlierWorkSchema } from './lib/content-schema';

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: CaseFrontmatterSchema,
});

const earlierWork = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/earlier-work' }),
  schema: EarlierWorkSchema,
});

export const collections = { cases, earlierWork };
