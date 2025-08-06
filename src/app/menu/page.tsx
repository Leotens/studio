import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/data';
import type { Product } from '@/lib/data';
import { SidebarTrigger } from '@/components/ui/sidebar';

const MenuCategory = ({
  title,
  items,
}: {
  title: string;
  items: Product[];
}) => (
  <section className="px-6 py-4">
    <h2 className="font-headline text-2xl font-bold text-foreground">{title}</h2>
    <div className="mt-4 space-y-4">
      {items.map((item) => (
        <Link href="/product-detail" key={item.id} className="block">
          <div className="flex items-center gap-4 rounded-lg bg-card p-3 transition-shadow hover:shadow-lg">
            <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                data-ai-hint={`${item.name.toLowerCase().replace(' ', '')}`}
              />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">{item.name}</h3>
              <p className="text-sm text-muted-foreground">
                ${item.price.toFixed(2)}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default function MenuPage() {
  const hotCoffees = products.filter((p) => p.category === 'Café Caliente');
  const coldCoffees = products.filter((p) => p.category === 'Café Frío');
  const desserts = products.filter((p) => p.category === 'Postres');

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-10 bg-background/80 p-6 backdrop-blur-sm flex justify-between items-center">
        <h1 className="font-headline text-3xl font-bold text-foreground">
          Menú
        </h1>
        <SidebarTrigger />
      </header>
      <main className="flex-1 overflow-y-auto">
        <MenuCategory title="Café Caliente" items={hotCoffees} />
        <MenuCategory title="Café Frío" items={coldCoffees} />
        <MenuCategory title="Postres" items={desserts} />
      </main>
    </div>
  );
}
