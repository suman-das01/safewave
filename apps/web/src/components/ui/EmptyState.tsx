import type { ReactNode } from 'react';
import { Button } from './Button';
import { Card } from './Card';

type EmptyStateProps = {
  title: ReactNode;
  description?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center gap-4 p-6 text-center md:p-8">
      <div className="space-y-1">
        <div className="text-lg font-semibold text-text">{title}</div>
        {description ? <p className="max-w-xl text-sm leading-6 text-muted">{description}</p> : null}
      </div>
      {actionLabel && onAction ? <Button onClick={onAction}>{actionLabel}</Button> : null}
    </Card>
  );
}
