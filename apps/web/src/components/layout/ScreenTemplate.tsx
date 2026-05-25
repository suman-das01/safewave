import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';

type ScreenTemplateProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
};

export function ScreenTemplate({ eyebrow, title, description, actions, children }: ScreenTemplateProps) {
  return (
    <Card className="overflow-hidden border-border/60 bg-surface/80 shadow-calm backdrop-blur-sm">
      <div className="space-y-7 p-5 md:p-8 lg:p-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            {eyebrow ? <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{eyebrow}</div> : null}
            <h1 className="font-display text-3xl font-semibold tracking-tight text-text md:text-4xl lg:text-[2.9rem]">{title}</h1>
            {description ? <p className="max-w-2xl text-sm leading-6 text-muted md:text-base">{description}</p> : null}
          </div>
          {actions ? <div className="flex items-center gap-3 md:self-start">{actions}</div> : null}
        </div>
        {children}
      </div>
    </Card>
  );
}
