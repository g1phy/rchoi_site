import { cn } from '@/lib/utils';
import Spinner from './Spinner';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  className?: string;
}

const variantClasses = {
  primary:
    'bg-primary hover:bg-primary-hover text-primary-foreground shadow-lg shadow-primary/30',
  secondary: 'bg-secondary hover:bg-secondary/80 text-secondary-foreground',
  danger: 'bg-error hover:bg-error-light text-primary-foreground shadow-lg shadow-error/30',
};

const sizeClasses = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-3 text-base',
  lg: 'px-6 py-4 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  type = 'button',
  onClick,
  className,
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={cn(
        'w-full rounded-lg font-medium',
        'transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        !isDisabled && 'hover:scale-105 active:scale-95',
        variantClasses[variant],
        sizeClasses[size],
        variant === 'primary' && 'focus:ring-primary',
        variant === 'secondary' && 'focus:ring-gray-500',
        variant === 'danger' && 'focus:ring-error',
        className
      )}
    >
      <span className="flex items-center justify-center gap-2">
        {isLoading && <Spinner size="sm" />}
        <span>{isLoading ? 'Загрузка...' : children}</span>
      </span>
    </button>
  );
}
