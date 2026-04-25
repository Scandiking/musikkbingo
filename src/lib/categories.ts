import type { SongCategory } from './types';
import hits80s from '../data/categories/80s-hits.json';
import hits90s from '../data/categories/90s-hits.json';
import norskPop from '../data/categories/norsk-pop.json';
import landeplager from '../data/categories/landeplager.json';

export const CATEGORIES: SongCategory[] = [
  hits80s as SongCategory,
  hits90s as SongCategory,
  norskPop as SongCategory,
  landeplager as SongCategory,
];

export function buildSongPool(selectedIds: string[]): string[] {
  const songs = CATEGORIES
    .filter(c => selectedIds.includes(c.id))
    .flatMap(c => c.songs);
  return [...new Set(songs)];
}
