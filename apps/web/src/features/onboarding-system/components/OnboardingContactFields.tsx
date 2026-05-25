import type { EmergencyContact } from '@/types/onboarding';
import { FieldLabel } from '@/components/ui/FieldLabel';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { cn } from '@/lib/cn';

type OnboardingContactFieldsProps = {
  contacts: EmergencyContact[];
  onChange: (contacts: EmergencyContact[]) => void;
};

export function OnboardingContactFields({ contacts, onChange }: OnboardingContactFieldsProps) {
  const updateContact = (id: string, patch: Partial<EmergencyContact>) => {
    onChange(contacts.map((contact) => (contact.id === id ? { ...contact, ...patch } : contact)));
  };

  return (
    <div className="space-y-4">
      {contacts.map((contact, index) => (
        <div key={contact.id} className={cn('space-y-4 rounded-3xl border border-border bg-surface p-4 md:p-5', index > 0 && 'bg-surfaceMuted')}>
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-semibold text-text">Trusted contact {index + 1}</div>
            <div className="text-xs font-medium text-muted">For emergency sharing</div>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <FieldLabel>Name</FieldLabel>
              <Input value={contact.name} onChange={(event) => updateContact(contact.id, { name: event.target.value })} placeholder="e.g. Amina Rahman" />
            </div>
            <div className="space-y-2">
              <FieldLabel>Phone</FieldLabel>
              <Input value={contact.phone} onChange={(event) => updateContact(contact.id, { phone: event.target.value })} placeholder="e.g. +1 555 014 908" />
            </div>
          </div>
          <div className="space-y-2">
            <FieldLabel>Relationship</FieldLabel>
            <Textarea
              value={contact.relationship}
              onChange={(event) => updateContact(contact.id, { relationship: event.target.value })}
              placeholder="e.g. sister, friend, roommate"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
