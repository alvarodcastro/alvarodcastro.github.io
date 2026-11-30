import type { CollectionEntry } from 'astro:content';

export type Publication = CollectionEntry<'publications'>;

export function highlightOwnerName(authors: string[], ownerName: string): string {
  return authors
    .map((a) => (a.trim() === ownerName.trim() ? `<strong>${a}</strong>` : a))
    .join(', ');
}

export const pubTypeLabels: Record<string, string> = {
  journal: 'Journal',
  conference: 'Conference',
  workshop: 'Workshop',
  preprint: 'Preprint',
  'book-chapter': 'Book Chapter',
  poster: 'Poster',
  demo: 'Demo',
  thesis: 'Thesis',
  'technical-report': 'Technical Report',
};

export const pubStatusLabels: Record<string, string> = {
  published: 'Published',
  accepted: 'Accepted',
  'under-review': 'Under Review',
  preprint: 'Preprint',
  'in-preparation': 'In Preparation',
};

export const pubTypeColors: Record<string, string> = {
  journal: 'bg-tone-journal-bg text-tone-journal-fg border-tone-journal-line',
  conference: 'bg-tone-conference-bg text-tone-conference-fg border-tone-conference-line',
  workshop: 'bg-tone-workshop-bg text-tone-workshop-fg border-tone-workshop-line',
  preprint: 'bg-tone-preprint-bg text-tone-preprint-fg border-tone-preprint-line',
  'book-chapter': 'bg-tone-chapter-bg text-tone-chapter-fg border-tone-chapter-line',
  poster: 'bg-tone-poster-bg text-tone-poster-fg border-tone-poster-line',
  demo: 'bg-tone-demo-bg text-tone-demo-fg border-tone-demo-line',
  thesis: 'bg-tone-thesis-bg text-tone-thesis-fg border-tone-thesis-line',
  'technical-report': 'bg-tone-report-bg text-tone-report-fg border-tone-report-line',
};
