import Link from 'next/link';
import { getAllProducts } from '@/lib/products';

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-6 py-12">
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
          Products
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Tools and apps I've built.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <Link 
            key={product.slug} 
            href={`/products/${product.slug}`}
            className="group flex flex-col h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:shadow-lg hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300"
          >
            <div className="relative aspect-[4/3] bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
               <img 
                 src={product.image} 
                 alt={product.title}
                 className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
               />
            </div>
            
            <div className="flex flex-col flex-1 p-6">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-teal-500 transition-colors">
                {product.title}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4 line-clamp-2 flex-1">
                {product.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {product.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

