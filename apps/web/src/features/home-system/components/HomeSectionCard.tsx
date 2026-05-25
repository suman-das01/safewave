import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export type HomeSectionCardProps = {
  title: string;
  description?: string;
  badge?: string;
  children: ReactNode;
};

export function HomeSectionCard({ title, description, badge, children }: HomeSectionCardProps) {
  return (
    <Card className="space-y-4 p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-text md:text-lg">{title}</h3>
          {description ? <p className="mt-1 text-sm leading-6 text-muted">{description}</p> : null}
        </div>
        {badge ? <Badge tone="neutral">{badge}</Badge> : null}
      </div>
      {children}
    </Card>
  );
}
