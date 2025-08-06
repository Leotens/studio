import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
  imageClassName?: string;
  aspectRatio?: 'portrait' | 'square';
}

export function ProductCard({
  product,
  className,
  imageClassName,
  aspectRatio = 'square',
}: ProductCardProps) {
  return (
    <Link href="/product-detail" className="block h-full">
      <Card
        className={cn(
          'overflow-hidden transition-shadow hover:shadow-xl h-full flex flex-col',
          className
        )}
      >
        <CardHeader className="p-0">
          <div
            className={cn(
              'relative w-full',
              aspectRatio === 'square' ? 'aspect-square' : 'aspect-[16/9]',
              imageClassName
            )}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={`${product.name.toLowerCase().replace(' ', '')}`}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-1">
          <CardTitle className="text-lg font-semibold text-foreground">
            {product.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            ${product.price.toFixed(2)}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
