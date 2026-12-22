import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

export type Project = CollectionEntry<'projects'>;
export type ProjectData = Project['data'];
export type MediaSrc = ImageMetadata | string;

/** Pixel sizes of the legacy public images (served unchanged at /images/*.jpg). */
const LEGACY_SIZES: Record<string, [number, number]> = {
  '/images/vn_night.jpg': [1280, 720],
  '/images/vn_town.jpg': [1280, 720],
  '/images/vn_dialogue.jpg': [1280, 720],
  '/images/vn_vehicle.jpg': [1280, 720],
};

export function legacySize(src: string): [number, number] {
  return LEGACY_SIZES[src] ?? [192, 192];
}

export function isLowRes(src: MediaSrc): boolean {
  return typeof src === 'string' && legacySize(src)[0] < 640;
}

export const STATUS_LABEL: Record<NonNullable<ProjectData['status']>, string> = {
  'in-development': 'In development',
  'vertical-slice': 'Vertical slice',
  'build-available': 'Build available',
  complete: 'Complete',
  archived: 'Archived',
};

export const STACK_LABEL: Record<ProjectData['stack'], string> = {
  cpp: 'Unreal · C++',
  blueprint: 'Unreal · Blueprints',
  unity: 'Unity · C#',
};

const byOrder = (a: Project, b: Project) => a.data.order - b.data.order;

export async function getProjects(filter?: (p: Project) => boolean): Promise<Project[]> {
  const all = await getCollection('projects');
  return (filter ? all.filter(filter) : all).sort(byOrder);
}

export async function getPagedProjects(): Promise<Project[]> {
  return getProjects((p) => p.data.hasPage);
}

export function projectUrl(p: Project | string): string {
  return `/projects/${typeof p === 'string' ? p : p.id}/`;
}

/**
 * Explicit `related` first; then fill from the same stack, then anything,
 * always skipping the project itself and projects without a page.
 */
export function pickRelated(current: Project, pool: Project[], count = 3): Project[] {
  const paged = pool.filter((p) => p.data.hasPage && p.id !== current.id);
  const explicit = current.data.related
    .map((ref) => paged.find((p) => p.id === ref.id))
    .filter((p): p is Project => Boolean(p));

  const rest = paged
    .filter((p) => !explicit.includes(p))
    .sort((a, b) => {
      const sa = a.data.stack === current.data.stack ? 0 : 1;
      const sb = b.data.stack === current.data.stack ? 0 : 1;
      return sa - sb || a.data.order - b.data.order;
    });

  return [...explicit, ...rest].slice(0, count);
}

/** Previous / next in display order, among projects with pages (wraps). */
export function neighbours(current: Project, paged: Project[]) {
  const i = paged.findIndex((p) => p.id === current.id);
  const prev = paged[(i - 1 + paged.length) % paged.length];
  const next = paged[(i + 1) % paged.length];
  return { prev, next };
}

type MediaEntry = { src?: ImageMetadata; legacySrc?: string };

/** The renderable source of a media entry (asset or legacy public URL). */
export function srcOf(m: MediaEntry): MediaSrc {
  return (m.src ?? m.legacySrc) as MediaSrc;
}

/** "Sword Combat — Unreal Engine 5.7" → ["Sword Combat", "Unreal Engine 5.7"] for two-line display. */
export function splitTitle(title: string): [string, string | undefined] {
  const [main, ...rest] = title.split(' — ');
  return [main, rest.length ? rest.join(' — ') : undefined];
}
