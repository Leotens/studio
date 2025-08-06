
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { products } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useCart } from '@/hooks/use-cart';

// We'll use the first product with size options as a sample
const sampleProduct = products.find((p) => p.options?.size)!;

export default function ProductDetailPage() {
  const [size, setSize] = useState(sampleProduct.options?.size?.[1] || '');
  const { toast } = useToast();
  const { addToCart } = useCart();


  const handleAddToCart = () => {
    addToCart(sampleProduct);
    toast({
      title: '¡Añadido al carrito!',
      description: `${sampleProduct.name} ${size ? `(${size})` : ''} se ha añadido a tu carrito.`,
      action: (
        <Button asChild variant="secondary">
          <Link href="/cart">Ver Carrito</Link>
        </Button>
      )
    });
  };

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-10 flex items-center bg-background/80 p-2 backdrop-blur-sm">
        <Link href="/menu" passHref>
          <Button variant="ghost" size="icon">
            <ChevronLeft className="h-6 w-6" />
            <span className="sr-only">Back to menu</span>
          </Button>
        </Link>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="relative h-80 w-full">
          <Image
            src={sampleProduct.image}
            alt={sampleProduct.name}
            fill
            className="object-cover"
            data-ai-hint="latte"
          />
        </div>
        <div className="p-6">
          <h1 className="font-headline text-3xl font-bold text-foreground">
            {sampleProduct.name}
          </h1>
          <p className="mt-2 text-2xl font-semibold text-primary">
            ${sampleProduct.price.toFixed(2)}
          </p>
          <p className="mt-4 text-base text-muted-foreground">
            {sampleProduct.description}
          </p>
        </div>

        {sampleProduct.options?.size && (
          <div className="p-6 pt-0">
            <h2 className="text-lg font-semibold text-foreground">Tamaño</h2>
            <RadioGroup
              defaultValue={size}
              onValueChange={setSize}
              className="mt-4 grid grid-cols-3 gap-4"
            >
              {sampleProduct.options.size.map((option) => (
                <div key={option}>
                  <RadioGroupItem
                    value={option}
                    id={option}
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor={option}
                    className={cn(
                      'flex h-14 cursor-pointer items-center justify-center rounded-md border-2 border-muted bg-background px-4 py-2 text-base transition-colors hover:bg-accent hover:text-accent-foreground',
                      'peer-data-[state=checked]:border-primary peer-data-[state=checked]:font-semibold peer-data-[state=checked]:text-primary'
                    )}
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )}
      </main>

      <footer className="sticky bottom-0 border-t bg-background p-4">
        <Button size="lg" className="w-full text-lg" onClick={handleAddToCart}>
          Añadir al Carrito
        </Button>
      </footer>
    </div>
  );
}
