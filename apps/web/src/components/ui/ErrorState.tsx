import type { ReactNode } from 'react';
import { Button } from './Button';
import { Surface } from './Surface';

type ErrorStateProps = {
  title?: string;
  description: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
};

export function ErrorState({
  title = 'Something went wrong',
  description,
  actionLabel = 'Try again',
  onAction,
}: ErrorStateProps) {
  return (
    <Surface className="flex min-h-[280px] flex-col justify-center gap-4 p-6 md:p-8">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-text">{title}</h2>
        <p className="max-w-xl text-sm leading-6 text-muted">{description}</p>
      </div>
      {onAction ? <Button onClick={onAction}>{actionLabel}</Button> : null}
    </Surface>
  );
}