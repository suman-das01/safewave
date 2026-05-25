import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';

type OnboardingPermissionCardProps = {
  title: string;
  description: string;
  status: string;
  actionLabel: string;
  onAction: () => void;
  tone?: 'neutral' | 'primary' | 'warning';
  icon?: ReactNode;
};

export function OnboardingPermissionCard({
  title,
  description,
  status,
  actionLabel,
  onAction,
  tone = 'neutral',
  icon,
}: OnboardingPermissionCardProps) {
  return (
    <Card className={cn('space-y-4 p-5 md:p-6', tone === 'primary' && 'border-primary/20 bg-primary/6')}>
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface text-primary">{icon ?? '•'}</div>
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-text">{title}</h3>
            <Badge tone={tone}>{status}</Badge>
          </div>
          <p className="text-sm leading-6 text-muted">{description}</p>
        </div>
      </div>
      <Button variant="secondary" onClick={onAction} className="w-full sm:w-auto">
        {actionLabel}
      </Button>
    </Card>
  );
}
