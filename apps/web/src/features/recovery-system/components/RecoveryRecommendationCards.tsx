import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export function RecoveryRecommendationCards() {
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {[
        'Keep the app open for the next few minutes if it helps.',
        'Review the incident notes later when the moment feels lighter.',
        'Reach out to a trusted contact if you want company or support.',
      ].map((item, index) => (
        <Card key={item} className="space-y-3 p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="text-base font-semibold text-text">Recommendation {index + 1}</div>
            <Badge tone={index === 0 ? 'primary' : index === 1 ? 'neutral' : 'success'}>Suggested</Badge>
          </div>
          <div className="text-sm leading-6 text-muted">{item}</div>
        </Card>
      ))}
    </div>
  );
}
