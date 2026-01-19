import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen max-w-2xl mx-auto px-6 py-12">
      <div className="flex flex-col items-start gap-8">
        <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-zinc-100 dark:border-zinc-800">
           <div className="w-full h-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-400">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
               <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
             </svg>
           </div>
        </div>
        
        <div className="space-y-6">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Hi, I'm a Developer.
          </h1>
          
          <div className="prose prose-zinc dark:prose-invert">
            <p>
              I am a passionate software engineer with a love for building scalable web applications and exploring new technologies.
              I specialize in full-stack development using the React ecosystem, Node.js, and modern cloud infrastructure.
            </p>
            <p>
              When I'm not coding, you can find me contributing to open-source projects, writing technical articles, or creating educational content for the developer community.
            </p>
            <p>
              Feel free to explore my blog, check out my projects, or watch my latest coding tutorials in the videos section.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

