import Link from 'next/link';
import { getSortedPostsData } from '@/lib/posts';

export default function BlogPage() {
  const allPostsData = getSortedPostsData();

  return (
    <main className="min-h-screen max-w-2xl mx-auto px-6 py-12">
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
          Blog
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Writing about code, design, and everything in between.
        </p>
      </header>

      <div className="space-y-10">
        {allPostsData.map(({ id, date, title, description }) => (
          <article 
            key={id} 
            className="group relative flex flex-col items-start p-6 -mx-6 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:shadow-sm transition-all duration-300"
          >
            <h2 className="text-xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100 mb-2">
              <Link href={`/blog/${id}`}>
                <span className="absolute inset-0 z-20" />
                <span className="relative z-10">{title}</span>
              </Link>
            </h2>
            <time
              dateTime={date}
              className="relative z-10 order-first mb-3 flex items-center text-sm text-zinc-400 dark:text-zinc-500 pl-3.5"
            >
              <span className="absolute inset-y-0 left-0 flex items-center" aria-hidden="true">
                <span className="h-4 w-0.5 rounded-full bg-zinc-200 dark:bg-zinc-500" />
              </span>
              {date}
            </time>
            <p className="relative z-10 mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {description}
            </p>
            <div
              aria-hidden="true"
              className="relative z-10 mt-4 flex items-center text-sm font-medium text-teal-500"
            >
              Read article
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="ml-1 h-4 w-4 stroke-current"
              >
                <path
                  d="M6.75 5.75 9.25 8l-2.5 2.25"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

