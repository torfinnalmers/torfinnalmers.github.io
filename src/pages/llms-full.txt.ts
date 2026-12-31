import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublishableCase } from '../lib/content-schema';
import {
  ABOUT_INTRO,
  BACKGROUND_TIMELINE,
  HOW_I_BUILD,
  SITE,
  WORKING_PRINCIPLES,
} from '../lib/site-data';

export const GET: APIRoute = async () => {
  const publishedCases = (await getCollection('cases'))
    .filter((entry) => isPublishableCase(entry.data))
    .sort((a, b) => a.data.order - b.data.order);

  const earlierWork = (await getCollection('earlierWork')).sort(
    (a, b) => a.data.order - b.data.order
  );

  const sections: string[] = [
    `# ${SITE.name} — Full Plain-Text Portfolio`,
    '',
    SITE.thesis,
    '',
    `Location: ${SITE.availability} | Languages: ${SITE.languages.join(', ')}`,
    `Role: ${SITE.role} at Aleris. ${SITE.heroLead}`,
    `Contact: ${SITE.links.email} | LinkedIn: ${SITE.links.linkedin} | GitHub: ${SITE.links.github}`,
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

  sections.push(
    '',
    `# ${HOW_I_BUILD.title}`,
    '',
    HOW_I_BUILD.lead,
    '',
    `Role: ${HOW_I_BUILD.execSummary.role}`,
    `Scope: ${HOW_I_BUILD.execSummary.scope}`,
    `Collaborators: ${HOW_I_BUILD.execSummary.collaborators}`,
    `Bottom Line: ${HOW_I_BUILD.execSummary.bottomLine}`,
    '',
    '## My five-step workflow',
    ...HOW_I_BUILD.operatingLoop.map((step, i) => `${i + 1}. **${step.label}:** ${step.detail}`),
    '',
    '## Turning important rules into automated checks',
    ...HOW_I_BUILD.checkMechanisms.map((item) => `- **${item.label}:** ${item.detail}`),
    '',
    '## Where my work stops and engineering takes over',
    ...HOW_I_BUILD.visibilityTest.flatMap((p) => [p, '']),
    HOW_I_BUILD.harnessNote,
    '',
    '---',
    '',
    '# Selected Earlier Product Work',
    ''
  );

  for (const item of earlierWork) {
    sections.push(
      `## ${item.data.title} — ${item.data.subtitle}`,
      `Role: ${item.data.role}`,
      item.data.summary,
      ...(item.data.evidence ? [`Evidence: ${item.data.evidence}`] : []),
      ''
    );
  }

  sections.push(
    '---',
    '',
    '# About & Working Principles',
    '',
    `## ${ABOUT_INTRO.heading}`,
    '',
    ABOUT_INTRO.lead,
    '',
    ...ABOUT_INTRO.paragraphs.flatMap((p) => [p, '']),
    '## How I Work',
    ...WORKING_PRINCIPLES.map((principle) => `- **${principle.title}:** ${principle.detail}`),
    '',
    '## Selected Background',
    ...BACKGROUND_TIMELINE.map((entry) => `- **${entry.period} — ${entry.role}:** ${entry.detail}`),
    ''
  );

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
