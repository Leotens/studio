
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { total, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate payment processing
    toast({
      title: '¡Pago exitoso!',
      description: 'Tu pedido ha sido realizado.',
    });
    
    // Here you would typically save the order to a database
    // For now, we just clear the cart
    clearCart();

    // Redirect to profile page to see order history
    router.push('/profile');
  };

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-10 flex items-center bg-background/80 p-4 backdrop-blur-sm">
        <Link href="/cart" passHref>
          <Button variant="ghost" size="icon">
            <ChevronLeft className="h-6 w-6" />
            <span className="sr-only">Volver al carrito</span>
          </Button>
        </Link>
        <h1 className="font-headline text-2xl font-bold text-foreground mx-auto">
          Checkout
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        <form onSubmit={handlePayment}>
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Información de Envío</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Nombre Completo</Label>
                  <Input id="name" placeholder="Ana Sofía" required />
                </div>
                <div>
                  <Label htmlFor="address">Dirección</Label>
                  <Input id="address" placeholder="Calle Falsa 123" required />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">Información de Pago</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="card-number">Número de Tarjeta</Label>
                  <Input id="card-number" placeholder="**** **** **** 1234" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiración</Label>
                    <Input id="expiry" placeholder="MM/AA" required />
                  </div>
                  <div>
                    <Label htmlFor="cvc">CVC</Label>
                    <Input id="cvc" placeholder="123" required />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </main>

      <footer className="sticky bottom-0 border-t bg-background p-4 mt-auto">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-bold">Total a Pagar</span>
          <span className="text-lg font-bold">${total.toFixed(2)}</span>
        </div>
        <Button size="lg" className="w-full text-lg" type="submit" onClick={handlePayment}>
          Pagar Ahora
        </Button>
      </footer>
    </div>
  );
}
