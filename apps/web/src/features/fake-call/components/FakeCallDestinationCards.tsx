import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Surface } from '@/components/ui/Surface';
import type { FakeDestinationShortcut } from '@/types/fakeCall';

type FakeCallDestinationCardsProps = {
  destinations: FakeDestinationShortcut[];
  onSelect: (label: string) => void;
};

export function FakeCallDestinationCards({ destinations, onSelect }: FakeCallDestinationCardsProps) {
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {destinations.map((destination) => (
        <Card key={destination.label} className="space-y-3 p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-base font-semibold text-text">{destination.label}</div>
              <div className="text-sm text-muted">Safe destination shortcut</div>
            </div>
            <Badge tone={destination.tone}>{destination.tone}</Badge>
          </div>
          <Surface className="px-4 py-3 text-sm leading-6 text-muted">{destination.detail}</Surface>
          <Button variant="secondary" className="w-full" onClick={() => onSelect(destination.label)}>
            Select destination
          </Button>
        </Card>
      ))}
    </div>
  );
}
