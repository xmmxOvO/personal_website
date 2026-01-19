import Link from 'next/link';
import { getVideoById, getAllVideos } from '@/lib/videos';

export function generateStaticParams() {
  const videos = getAllVideos();
  return videos.map((video) => ({
    id: video.id,
  }));
}

export default async function VideoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const video = getVideoById(id);

  if (!video) {
    return <div className="p-12 text-center">Video not found</div>;
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-6 py-12">
      <Link
        href="/videos"
        className="text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors mb-8 block font-medium"
      >
        ← Back to videos
      </Link>

      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-lg mb-8 ring-1 ring-zinc-200 dark:ring-zinc-800">
        <iframe
          src={`//player.bilibili.com/player.html?bvid=${id}&page=1&high_quality=1&danmaku=0`}
          className="w-full h-full border-0"
          allowFullScreen
          sandbox="allow-top-navigation allow-same-origin allow-forms allow-scripts allow-popups"
        ></iframe>
      </div>

      <header>
        <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
          {video.title}
        </h1>
        <div className="flex items-center text-zinc-500 mb-6">
          <time dateTime={video.date}>{video.date}</time>
        </div>
        {video.description && (
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
            {video.description}
          </p>
        )}
      </header>
    </main>
  );
}

