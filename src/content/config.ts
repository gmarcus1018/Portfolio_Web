import { defineCollection, z } from 'astro:content';

// Content collection for project pages.
// Each project lives as a .mdx file in src/content/projects/.
// The schema below defines what frontmatter every project must include.
// Adding a new project = creating a new .mdx file with this frontmatter.

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    // Display
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),

    // Listing / homepage
    order: z.number(),                  // controls sort order on project list
    discipline: z.enum(['Hardware', 'Digital Design', 'Mechanical', 'Software']),
    featured: z.boolean().default(false),

    // Status badges shown on the project page
    projectNumber: z.string(),          // "01", "02", etc — displayed in hero
    status: z.string(),                 // "v1.0 — In fabrication"
    statusKind: z.enum(['active', 'complete', 'archived']).default('complete'),
    scope: z.string().default('Solo'),  // "Solo" / "Team (N)"

    // Tags shown under the title
    tags: z.array(z.string()),

    // Repo + files
    repo: z.string().optional(),

    // Hero image (optional). If absent, ProjectHero renders a styled placeholder.
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),

    // SEO / social
    description: z.string(),            // meta description
  }),
});

export const collections = { projects };
