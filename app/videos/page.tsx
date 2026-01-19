import Link from 'next/link';
import { getAllVideos } from '@/lib/videos';
import { FaPlay } from 'react-icons/fa';

export default function VideosPage() {
  const videos = getAllVideos();

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-6 py-12">
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
          Videos
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Tutorials, demos, and tech talks.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <Link 
            key={video.id} 
            href={`/videos/${video.id}`}
            className="group block"
          >
            <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 mb-4 ring-1 ring-zinc-200 dark:ring-zinc-800">
               <img 
                 src={video.coverImage} 
                 alt={video.title}
                 className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center pl-1 shadow-lg">
                   <FaPlay className="text-zinc-900 w-4 h-4" />
                 </div>
               </div>
            </div>
            
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-1 group-hover:text-teal-500 transition-colors line-clamp-2">
              {video.title}
            </h2>
            <div className="flex items-center text-sm text-zinc-500">
              <time dateTime={video.date}>{video.date}</time>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

