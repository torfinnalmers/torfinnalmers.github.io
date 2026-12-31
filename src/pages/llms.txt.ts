import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublishableCase } from '../lib/content-schema';
import { SITE } from '../lib/site-data';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.toString() || 'https://torfinn.work').replace(/\/$/, '');
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const rootUrl = `${origin}${base}`;

  const publishedCases = (await getCollection('cases'))
    .filter((entry) => isPublishableCase(entry.data))
    .sort((a, b) => a.data.order - b.data.order);

  const earlierWork = (await getCollection('earlierWork')).sort(
    (a, b) => a.data.order - b.data.order
  );

  const lines = [
    `# ${SITE.name} — ${SITE.role} (${SITE.region})`,
    '',
    `> ${SITE.metaDescription}`,
    '',
    `Location: ${SITE.location} | Languages: ${SITE.languages.join(', ')}`,
    `Contact: ${SITE.links.email} | LinkedIn: ${SITE.links.linkedin} | GitHub: ${SITE.links.github}`,
    '',
    '## Core Pages',
    `- [Home](${rootUrl}/): Overview, selected case studies, and earlier product work.`,
    `- [How I build with AI](${rootUrl}/how-i-build-with-ai/): Five-step workflow, automated checks, content rules, and ownership boundaries.`,
    `- [About](${rootUrl}/about/): Background, working principles, timeline, languages, and contact details.`,
    `- [Design System](${rootUrl}/system/): Live W3C design tokens, WCAG 2.2 AA contrast table, and UI primitives.`,
    `- [Full Plain-Text Portfolio](${rootUrl}/llms-full.txt): Complete plain-text version of all published case studies, AI operating loop, and background.`,
    '',
    '## Published Case Studies',
    ...publishedCases.map(
      (entry) => `- [${entry.data.title}](${rootUrl}/cases/${entry.id}/): ${entry.data.bottomLine}`
    ),
    '',
    '## Selected Earlier Product Work',
    ...earlierWork.map(
      (item) => `- **${item.data.title}** (${item.data.role}): ${item.data.evidence ?? item.data.summary}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
