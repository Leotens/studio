
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Star, ShoppingBag, UtensilsCrossed } from 'lucide-react';

const orderHistory = [
    {
        id: 'ORD-001',
        date: '2024-07-22',
        total: 9.00,
        items: ['Latte', 'Croissant']
    },
    {
        id: 'ORD-002',
        date: '2024-07-20',
        total: 4.50,
        items: ['Cappuccino']
    }
];


export default function ProfilePage() {
  return (
    <div className="flex h-full flex-col">
       <header className="flex items-center justify-between p-6">
          <h1 className="font-headline text-3xl font-bold text-foreground">Perfil</h1>
          <SidebarTrigger />
        </header>
      <main className="flex-1 overflow-y-auto p-6 pt-0">
        <div className="flex flex-col items-center gap-4">
          <Avatar className="h-24 w-24 border-4 border-secondary">
            <AvatarImage
              src="https://placehold.co/100x100"
              alt="User Name"
              data-ai-hint="person portrait"
            />
            <AvatarFallback>UN</AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h1 className="font-headline text-2xl font-bold text-foreground">
              Ana Sofía
            </h1>
            <p className="text-muted-foreground">ana.sofia@example.com</p>
          </div>
        </div>

        <section className="mt-8">
          <Card className="bg-secondary shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-xl text-secondary-foreground">
                <Star className="text-primary" />
                Programa de Lealtad
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground">Puntos Acumulados</p>
              <p className="font-headline text-6xl font-bold text-primary">
                1,240
              </p>
              <Button className="mt-4">Ver mis puntos</Button>
            </CardContent>
          </Card>
        </section>

        <section className="mt-8">
          <h2 className="font-headline text-xl font-bold text-foreground">
            Historial de Pedidos
          </h2>
          {orderHistory.length > 0 ? (
            <div className="mt-4 space-y-4">
                {orderHistory.map(order => (
                    <Card key={order.id}>
                        <CardHeader>
                            <CardTitle className="flex justify-between items-center text-lg">
                                <span>Pedido #{order.id.split('-')[1]}</span>
                                <span className="text-primary font-bold">${order.total.toFixed(2)}</span>
                            </CardTitle>
                            <CardDescription>{new Date(order.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{order.items.join(', ')}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
          ) : (
            <div className="mt-4 flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/50 bg-card">
              <p className="text-muted-foreground">No hay pedidos recientes.</p>
            </div>
          )}
        </section>

        <section className="mt-6">
          <h2 className="font-headline text-xl font-bold text-foreground">
            Favoritos
          </h2>
          <div className="mt-4 flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/50 bg-card">
            <p className="text-muted-foreground">No tienes favoritos guardados.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
