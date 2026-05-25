import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

type SOSStateCardProps = {
  title: string;
  description: string;
  badge: string;
  children?: ReactNode;
};

export function SOSStateCard({ title, description, badge, children }: SOSStateCardProps) {
  return (
    <Card className="space-y-4 p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-text md:text-lg">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
        </div>
        <Badge tone="danger">{badge}</Badge>
      </div>
      {children}
    </Card>
  );
}
