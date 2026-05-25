import { FieldLabel } from '@/components/ui/FieldLabel';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Card } from '@/components/ui/Card';

export function RecoveryNotesArea() {
  return (
    <Card className="space-y-4 p-5 md:p-6">
      <div>
        <div className="text-base font-semibold text-text">Incident notes area</div>
        <p className="mt-1 text-sm leading-6 text-muted">A private place to capture what matters after the event without forcing anything.</p>
      </div>
      <div className="space-y-3">
        <div className="space-y-2">
          <FieldLabel>Incident title</FieldLabel>
          <Input placeholder="Optional short title" />
        </div>
        <div className="space-y-2">
          <FieldLabel>Notes</FieldLabel>
          <Textarea placeholder="What happened, what helped, what should be remembered later" />
        </div>
      </div>
    </Card>
  );
}
