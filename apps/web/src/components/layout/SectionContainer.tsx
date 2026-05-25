import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type SectionContainerProps = HTMLAttributes<HTMLElement> & {
  title?: ReactNode;
  description?: ReactNode;
};

export function SectionContainer({ className, title, description, children, ...props }: SectionContainerProps) {
  return (
    <section className={cn('space-y-5', className)} {...props}>
      {title || description ? (
        <div className="space-y-1.5">
          {title ? <h2 className="text-base font-semibold tracking-tight text-text md:text-lg">{title}</h2> : null}
          {description ? <p className="max-w-2xl text-sm leading-6 text-muted">{description}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
