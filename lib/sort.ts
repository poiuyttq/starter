export type PostSort = 'date' | 'title';

export function parsePostSort(value: string | null | undefined): PostSort {
  return value === 'title' ? 'title' : 'date';
}
