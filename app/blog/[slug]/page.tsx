import { getPostData, getSortedPostsData } from '@/lib/posts';
import Markdown from 'react-markdown';
import Link from 'next/link';

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({
    slug: post.id,
  }));
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  // Await the params to get the slug
  const { slug } = await params;
  const postData = getPostData(slug);

  return (
    <article className="min-h-screen max-w-2xl mx-auto px-6 py-12">
      <Link
        href="/"
        className="text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors mb-8 block font-medium"
      >
        ← Back to home
      </Link>
      
      <header className="mb-10">
        <time className="text-zinc-400 text-sm mb-2 block">{postData.date}</time>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4 tracking-tight">
          {postData.title}
        </h1>
      </header>

      <div className="prose prose-zinc dark:prose-invert max-w-none prose-lg prose-p:leading-relaxed prose-a:text-teal-500 hover:prose-a:text-teal-600">
        <Markdown>{postData.content}</Markdown>
      </div>
    </article>
  );
}
