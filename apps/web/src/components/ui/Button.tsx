import { cloneElement, isValidElement, type ButtonHTMLAttributes, type ReactElement, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  asChild?: boolean;
  children: ReactNode;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primaryForeground shadow-calm hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-float',
  secondary: 'border border-border bg-surface text-text hover:-translate-y-0.5 hover:bg-elevated hover:shadow-soft',
  ghost: 'text-text hover:-translate-y-0.5 hover:bg-elevated',
  danger: 'bg-danger text-white shadow-calm hover:-translate-y-0.5 hover:bg-danger/90 hover:shadow-float',
};

export function Button({ className, variant = 'primary', leftIcon, rightIcon, asChild = false, children, ...props }: ButtonProps) {
  const resolvedClassName = cn(
    'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ease-out disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    variantStyles[variant],
    className,
  );

  if (asChild && isValidElement(children)) {
    return cloneElement(children as ReactElement<{ className?: string }>, {
      className: cn(resolvedClassName, (children.props as { className?: string }).className),
      ...props,
    });
  }

  return (
    <button
      className={resolvedClassName}
      {...props}
    >
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </button>
  );
}