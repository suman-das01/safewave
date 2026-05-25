import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';

type OnboardingTrustBlockProps = {
  title: string;
  description: string;
  points: string[];
  tone?: 'neutral' | 'primary' | 'success' | 'warning';
};

export function OnboardingTrustBlock({ title, description, points, tone = 'neutral' }: OnboardingTrustBlockProps) {
  return (
    <Card className={cn('space-y-4 p-5 md:p-6', tone === 'primary' && 'border-primary/20 bg-primary/6')}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-text">{title}</div>
          <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
        </div>
        <Badge tone={tone === 'neutral' ? 'neutral' : tone}>{tone === 'primary' ? 'Protected' : 'Trusted'}</Badge>
      </div>
      <ul className="grid gap-2 text-sm text-muted md:grid-cols-2">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-2 rounded-2xl border border-border bg-surface px-3 py-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
