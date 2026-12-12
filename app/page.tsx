import Link from 'next/link';
import { PostForm } from '@/components/PostForm';
import { SortSelect } from '@/components/SortSelect';
import { parsePostSort } from '@/lib/sort';
import { listPosts } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function HomePage({
  searchParams,
}: {
  searchParams: { sort?: string | string[] };
}) {
  const sort = parsePostSort(typeof searchParams.sort === 'string' ? searchParams.sort : null);
  const posts = await listPosts(sort);

  return (
    <section>
      <h1>Блог</h1>
      <PostForm />
      <SortSelect sort={sort} />

      {posts.length === 0 ? (
        <p className="muted">Постов пока нет — создайте первый.</p>
      ) : (
        <ul className="posts">
          {posts.map((post) => (
            <li key={post.id} className="card">
              <Link href={`/posts/${post.id}`}>
                <h3>{post.title}</h3>
              </Link>
              <p className="muted">
                {post.author} · {new Date(post.created_at).toLocaleString('ru-RU')}
              </p>
              <p>{post.body.slice(0, 160)}{post.body.length > 160 ? '…' : ''}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
