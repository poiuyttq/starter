'use client';

import { usePathname, useRouter } from 'next/navigation';
import { parsePostSort, type PostSort } from '@/lib/sort';

export function SortSelect({ sort }: { sort: PostSort }) {
  const pathname = usePathname();
  const router = useRouter();

  function changeSort(value: PostSort) {
    const params = new URLSearchParams(window.location.search);
    params.set('sort', value);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="sort-control">
      <label htmlFor="post-sort">Сортировка:</label>
      <select
        id="post-sort"
        value={sort}
        onChange={(event) => changeSort(parsePostSort(event.target.value))}
      >
        <option value="date">По дате</option>
        <option value="title">По заголовку</option>
      </select>
    </div>
  );
}
