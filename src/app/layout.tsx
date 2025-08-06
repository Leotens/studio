
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import { CartProvider } from '@/hooks/use-cart';

export const metadata: Metadata = {
  title: 'AURA Cafe App',
  description: 'Specialty coffee at your fingertips.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400;7..72,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn("font-body antialiased")}>
        <CartProvider>
          <SidebarProvider>
              <div className="relative mx-auto flex min-h-screen w-full max-w-sm flex-col bg-background shadow-2xl">
                <AppSidebar />
                <SidebarInset>
                  <div className="flex-1 pb-20">{children}</div>
                </SidebarInset>
              </div>
          </SidebarProvider>
        </CartProvider>
        <Toaster />
      </body>
    </html>
  );
}
