import { cn } from '@/lib/utils';

interface LabelProps {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}

export default function Label({
  htmlFor,
  children,
  required = false,
  className,
}: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn('block text-sm font-medium text-foreground mb-1', className)}
    >
      {children}
      {required && <span className="text-error ml-1">*</span>}
    </label>
  );
}
