export interface Video {
  id: string; // Bilibili BV ID
  title: string;
  coverImage: string;
  date: string;
  description?: string;
}

export const videos: Video[] = [
  {
    id: "BV1944y1M79g",
    title: "Understanding Next.js App Router",
    coverImage: "https://placehold.co/600x400/2563eb/ffffff?text=Next.js+Tutorial",
    date: "2023-11-01",
    description: "A deep dive into the new App Router features in Next.js 13+.",
  },
  {
    id: "BV1GL411B7H9",
    title: "TypeScript for Beginners",
    coverImage: "https://placehold.co/600x400/3178c6/ffffff?text=TypeScript+101",
    date: "2023-10-15",
    description: "Learn the basics of TypeScript and how to use it with React.",
  },
  {
    id: "BV15b4y117RJ",
    title: "Tailwind CSS Tips & Tricks",
    coverImage: "https://placehold.co/600x400/06b6d4/ffffff?text=Tailwind+CSS",
    date: "2023-09-28",
    description: "Boost your productivity with these advanced Tailwind techniques.",
  },
];

export function getAllVideos(): Video[] {
  return videos;
}

export function getVideoById(id: string): Video | undefined {
  return videos.find((video) => video.id === id);
}

