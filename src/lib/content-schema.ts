import { z } from 'zod';

/**
 * Closed publication vocabulary (Case 05 lesson: "active" vs "released").
 * Neither humans nor agents may invent an unexamined status term.
 */
export const PublicationStatusSchema = z.enum(['draft', 'review', 'published']);
export type PublicationStatus = z.infer<typeof PublicationStatusSchema>;

export const REQUIRED_CASE_HEADINGS = [
  'How it started',
  'Root cause',
  'Constraints and trade-offs',
  'What we built',
  'What changed',
] as const;

export const CasePlateSchema = z.object({
  srcBase: z.string().regex(/^\/images\/cases\/[a-z0-9-]+$/),
  alt: z.string().min(15),
  caption: z.string().min(10),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  orientation: z.enum(['portrait', 'landscape']).default('landscape'),
  beforeHeading: z.enum(REQUIRED_CASE_HEADINGS).default('What we built'),
});

export type CasePlate = z.infer<typeof CasePlateSchema>;

export const CaseFrontmatterSchema = z.object({
  title: z.string().min(5),
  shortTitle: z.string().min(3),
  status: PublicationStatusSchema,
  ndaChecked: z.boolean(),
  order: z.number().int().positive(),
  organization: z.string().min(2),
  period: z.string().min(4),
  role: z.string().min(4),
  scope: z.string().min(10),
  collaborators: z.string().min(4),
  bottomLine: z.string().min(20),
  summary: z.string().min(20),
  plate: CasePlateSchema.optional(),
});

export type CaseFrontmatter = z.infer<typeof CaseFrontmatterSchema>;

export const EarlierWorkSchema = z.object({
  title: z.string().min(3),
  subtitle: z.string().min(5),
  order: z.number().int().positive(),
  role: z.string().min(4),
  summary: z.string().min(20),
  evidence: z.string().min(10).optional(),
});

export type EarlierWorkItem = z.infer<typeof EarlierWorkSchema>;

/**
 * Publishing gate: a case study is live ONLY if status is explicitly
 * "published" AND ndaChecked is true. Unknown statuses are rejected by Zod.
 */
export function isPublishableCase(data: { status: PublicationStatus; ndaChecked: boolean }): boolean {
  return data.status === 'published' && data.ndaChecked === true;
}

/**
 * Relative luminance + WCAG 2.2 contrast ratio calculation for hex colors.
 */
export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error(`Expected 6-digit hex color, got "${hex}"`);
  }
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export const BANNED_AI_SLOP_TERMS = [
  'delve',
  'world-class',
  '10x visionary',
  'passionate changemaker',
  'game-changing',
  'synergy',
  'revolutionary',
  'unleash',
] as const;
