import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Surface } from '@/components/ui/Surface';

export function RecoverySupportCards() {
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {[
        { title: 'Quiet support', detail: 'No pressure to respond immediately.', tone: 'neutral' as const },
        { title: 'Practical next step', detail: 'Keep water, charger, and transport access nearby.', tone: 'primary' as const },
        { title: 'Follow-up window', detail: 'A calm check-in can happen later if needed.', tone: 'success' as const },
      ].map((item) => (
        <Card key={item.title} className="space-y-3 p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="text-base font-semibold text-text">{item.title}</div>
            <Badge tone={item.tone}>Support</Badge>
          </div>
          <Surface className="px-4 py-3 text-sm leading-6 text-muted">{item.detail}</Surface>
        </Card>
      ))}
    </div>
  );
}
