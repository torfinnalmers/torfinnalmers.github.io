import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublishableCase } from '../lib/content-schema';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.toString() || 'https://torfinnalmers.github.io').replace(/\/$/, '');
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const rootUrl = `${origin}${base}`;

  const publishedCases = (await getCollection('cases'))
    .filter((entry) => isPublishableCase(entry.data))
    .sort((a, b) => a.data.order - b.data.order);

  const earlierWork = (await getCollection('earlierWork')).sort(
    (a, b) => a.data.order - b.data.order
  );

  const lines = [
    '# Torfinn Almers — Principal Designer (Stockholm, Nordics)',
    '',
    '> Principal Designer connecting business, technology, and human experience in healthcare and complex systems across Sweden, Norway, and Denmark. Since 2026, builds working software by directing AI coding agents under explicit rules and automated checks.',
    '',
    '## Core Pages',
    `- [Home](${rootUrl}/): Overview, selected case studies, and earlier product work.`,
    `- [How I Build With AI](${rootUrl}/how-i-build-with-ai/): Operating loop (142 sessions), fail-first checks, closed schemas, and the Visibility Test.`,
    `- [Design System](${rootUrl}/system/): Live W3C design tokens, WCAG 2.2 AA contrast table, and UI primitives.`,
    `- [Full Plain-Text Portfolio](${rootUrl}/llms-full.txt): Complete plain-text version of all published case studies.`,
    '',
    '## Published Case Studies',
    ...publishedCases.map(
      (entry) => `- [${entry.data.title}](${rootUrl}/cases/${entry.id}/): ${entry.data.bottomLine}`
    ),
    '',
    '## Selected Earlier Product Work',
    ...earlierWork.map(
      (item) => `- **${item.data.title}** (${item.data.role}): ${item.data.evidence}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
