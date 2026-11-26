import type { Locale } from './data';

type Picture = { src: string; original?: string; alt: string };
type Video = { src: string; poster?: string; captions?: string; transcript: string };
type MediaEntry = Partial<Record<'overview' | 'architecture' | 'workflow' | 'engineering' | 'evidence', Picture>> & { demo?: Video };

// Add approved, localized assets here. Root-relative paths resolve under the deployment base.
export const caseMedia: Record<string, Partial<Record<Locale, MediaEntry>>> = {};
export function assetPath(name: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + name.replace(/^\//, '');
}
