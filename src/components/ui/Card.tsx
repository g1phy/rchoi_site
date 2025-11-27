import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  withShadow?: boolean;
}

export default function Card({
  children,
  className,
  withShadow = true,
}: CardProps) {
  return (
    <div className="relative group">
      {/* Gradient glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-lg blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200 animate-pulse"></div>

      {/* Card content */}
      <div
        className={cn(
          'relative bg-card rounded-lg p-6 md:p-8',
          'border border-border',
          withShadow && 'shadow-xl shadow-black/20',
          'animate-slideUp',
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
