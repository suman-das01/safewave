import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Surface } from '@/components/ui/Surface';
import type { GuardianContactReaction } from '@/types/guardian';

type GuardianReactionCardsProps = {
  contacts: GuardianContactReaction[];
};

export function GuardianReactionCards({ contacts }: GuardianReactionCardsProps) {
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {contacts.map((contact) => (
        <Card key={contact.name} className="space-y-3 p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-base font-semibold text-text">{contact.name}</div>
              <div className="text-sm text-muted">{contact.role}</div>
            </div>
            <Badge tone={contact.state === 'responded' ? 'success' : contact.state === 'viewing' ? 'primary' : 'neutral'}>{contact.state}</Badge>
          </div>
          <Surface className="space-y-2 px-4 py-3">
            <div className="text-sm font-semibold text-text">Reaction state</div>
            <div className="text-sm leading-6 text-muted">{contact.detail}</div>
          </Surface>
        </Card>
      ))}
    </div>
  );
}
