import Link from 'next/link';
import { getProductBySlug, getAllProducts } from '@/lib/products';

export function generateStaticParams() {
  const products = getAllProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return <div className="p-12 text-center">Product not found</div>;
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-6 py-12">
      <Link
        href="/products"
        className="text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors mb-8 block font-medium"
      >
        ← Back to products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
        <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 ring-1 ring-zinc-200 dark:ring-zinc-800">
           <img 
             src={product.image} 
             alt={product.title}
             className="object-cover w-full h-full"
           />
        </div>
        
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            {product.title}
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300 mb-6">
            {product.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {product.tags.map(tag => (
              <span 
                key={tag} 
                className="text-sm font-medium px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <button className="self-start px-6 py-3 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium hover:opacity-90 transition-opacity">
             View Live Demo
          </button>
        </div>
      </div>

      <div className="prose prose-zinc dark:prose-invert max-w-none border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <h3>About this Project</h3>
        <p>{product.content}</p>
      </div>
    </main>
  );
}

