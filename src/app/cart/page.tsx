
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { ChevronLeft, Trash2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CartPage() {
  const { items, removeFromCart, total } = useCart();

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-10 flex items-center bg-background/80 p-4 backdrop-blur-sm">
        <Link href="/menu" passHref>
          <Button variant="ghost" size="icon">
            <ChevronLeft className="h-6 w-6" />
            <span className="sr-only">Volver al menú</span>
          </Button>
        </Link>
        <h1 className="font-headline text-2xl font-bold text-foreground mx-auto">
          Mi Carrito
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="text-lg text-muted-foreground">Tu carrito está vacío.</p>
            <Button asChild className="mt-4">
              <Link href="/menu">Ir al Menú</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border">
                   <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
            <Separator className="my-6" />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        )}
      </main>
      
      {items.length > 0 && (
         <footer className="sticky bottom-0 border-t bg-background p-4">
            <Button size="lg" className="w-full text-lg as-child">
              <Link href="/checkout">Proceder al Pago</Link>
            </Button>
        </footer>
      )}
    </div>
  );
}
