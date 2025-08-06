
'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import AuraLogo from './AuraLogo';
import { Home, BookOpen, CircleUserRound, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { useCart } from '@/hooks/use-cart';
import { Badge } from './ui/badge';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/menu', icon: BookOpen, label: 'Menu' },
  { href: '/profile', icon: CircleUserRound, label: 'Profile' },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { items } = useCart();

  return (
    <Sidebar>
      <SidebarHeader>
        <AuraLogo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref legacyBehavior>
                  <SidebarMenuButton isActive={isActive}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <Button variant="outline" className="w-full relative" asChild>
            <Link href="/cart">
              <ShoppingCart className="mr-2" />
              Ver Carrito
              {items.length > 0 && (
                <Badge className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center rounded-full bg-primary text-primary-foreground">
                  {items.length}
                </Badge>
              )}
            </Link>
         </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
