import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-6">
        Welcome to My Portfolio
          </h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mb-8">
        I build accessible, pixel-perfect, performant, and delightful web experiences.
          </p>
      
      <div className="flex gap-4">
        <Link 
          href="/about"
          className="px-6 py-3 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium hover:opacity-90 transition-opacity"
        >
          About Me
        </Link>
        <Link 
          href="/blog"
          className="px-6 py-3 rounded-full border border-zinc-200 dark:border-zinc-700 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
          Read Blog
        </Link>
        </div>
      </main>
  );
}
