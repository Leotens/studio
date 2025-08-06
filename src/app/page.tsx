
import Image from 'next/image';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/ProductCard';
import AuraLogo from '@/components/AuraLogo';
import { SidebarTrigger } from '@/components/ui/sidebar';


export default function Home() {
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div className="flex h-full flex-col">
      <main className="flex-1 overflow-y-auto">
        <header className="p-6 pb-0 flex justify-between items-center">
          <AuraLogo className="!text-3xl" />
          <SidebarTrigger />
        </header>

        <section className="px-6 py-6">
          <div className="relative h-64 w-full overflow-hidden rounded-lg shadow-lg">
            <Image
              src="https://placehold.co/600x400"
              alt="Artistic latte art on a coffee"
              fill
              className="object-cover"
              data-ai-hint="latte art"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
              <h2 className="font-headline text-3xl font-bold text-white">
                Your Daily Ritual, Perfected.
              </h2>
            </div>
          </div>
        </section>

        <section className="px-6 py-6">
          <h2 className="font-headline text-2xl font-bold text-foreground">
            Favoritos del Mes
          </h2>
          <div className="mt-4 grid grid-cols-2 grid-rows-2 gap-4">
            {featuredProducts.length > 0 && (
              <div className="col-span-2 row-span-1">
                <ProductCard
                  product={featuredProducts[0]}
                  imageClassName="aspect-[16/9]"
                />
              </div>
            )}
            {featuredProducts.length > 1 && (
              <div className="col-span-1 row-span-1">
                <ProductCard product={featuredProducts[1]} />
              </div>
            )}
            {featuredProducts.length > 2 && (
              <div className="col-span-1 row-span-1">
                <ProductCard product={featuredProducts[2]} />
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
