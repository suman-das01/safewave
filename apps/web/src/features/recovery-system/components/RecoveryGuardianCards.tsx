import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Surface } from '@/components/ui/Surface';

export function RecoveryGuardianCards() {
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {[
        { name: 'Maya', detail: 'Reassured and standing by', tone: 'success' as const },
        { name: 'Omar', detail: 'Waiting for a calm follow-up', tone: 'primary' as const },
        { name: 'Sana', detail: 'Backup contact remains quiet', tone: 'neutral' as const },
      ].map((contact) => (
        <Card key={contact.name} className="space-y-3 p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-base font-semibold text-text">{contact.name}</div>
              <div className="text-sm text-muted">Guardian reassurance</div>
            </div>
            <Badge tone={contact.tone}>{contact.tone === 'success' ? 'Calm' : 'Available'}</Badge>
          </div>
          <Surface className="px-4 py-3 text-sm leading-6 text-muted">{contact.detail}</Surface>
        </Card>
      ))}
    </div>
  );
}
