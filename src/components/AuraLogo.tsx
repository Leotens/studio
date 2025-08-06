import type { FC } from 'react';
import { cn } from '@/lib/utils';

const AuraLogo: FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      className={cn(
        'font-headline text-4xl font-bold text-center text-foreground',
        className
      )}
    >
      Café <span className="text-primary">AURA</span>
    </div>
  );
};

export default AuraLogo;
