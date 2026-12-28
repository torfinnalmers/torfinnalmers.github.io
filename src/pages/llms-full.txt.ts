import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublishableCase } from '../lib/content-schema';

export const GET: APIRoute = async () => {
  const publishedCases = (await getCollection('cases'))
    .filter((entry) => isPublishableCase(entry.data))
    .sort((a, b) => a.data.order - b.data.order);

  const earlierWork = (await getCollection('earlierWork')).sort(
    (a, b) => a.data.order - b.data.order
  );

  const sections: string[] = [
    '# Torfinn Almers — Full Plain-Text Portfolio',
    '',
    'Location: Greater Stockholm Metropolitan Area, Sweden (Nordics: SE, NO, DK; Languages: Swedish, Norwegian, Danish, English)',
    'Role: Principal Designer at Aleris. Digital experience design, information architecture, strategy, and AI-assisted software building.',
    '',
    '---',
  ];

  for (const entry of publishedCases) {
    sections.push(
      '',
      `# ${entry.data.title}`,
      `Organization: ${entry.data.organization} | Period: ${entry.data.period} | Role: ${entry.data.role}`,
      `Scope: ${entry.data.scope}`,
      `Collaborators: ${entry.data.collaborators}`,
      `Bottom Line: ${entry.data.bottomLine}`,
      '',
      entry.body?.trim() || '',
      '',
      '---'
    );
  }

  sections.push('', '# Selected Earlier Product Work', '');
  for (const item of earlierWork) {
    sections.push(
      `## ${item.data.title} — ${item.data.subtitle}`,
      `Role: ${item.data.role}`,
      item.data.summary,
      `Evidence: ${item.data.evidence}`,
      ''
    );
  }

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
