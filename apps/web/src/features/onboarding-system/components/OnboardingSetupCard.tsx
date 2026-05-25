import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';

type OnboardingSetupCardProps = {
  title: string;
  description: string;
  status?: string;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function OnboardingSetupCard({ title, description, status, children, footer, className }: OnboardingSetupCardProps) {
  return (
    <Card className={cn('space-y-5 p-5 md:p-6', className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-text md:text-lg">{title}</h3>
          <p className="text-sm leading-6 text-muted">{description}</p>
        </div>
        {status ? <Badge tone="primary">{status}</Badge> : null}
      </div>
      {children}
      {footer ? <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">{footer}</div> : null}
    </Card>
  );
}
