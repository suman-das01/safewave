import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

type FakeCallConversationHelperProps = {
  prompts: string[];
};

export function FakeCallConversationHelper({ prompts }: FakeCallConversationHelperProps) {
  return (
    <Card className="space-y-4 p-5 md:p-6">
      <div>
        <div className="text-base font-semibold text-text">Fake conversation helper prompts</div>
        <p className="mt-1 text-sm leading-6 text-muted">Short lines that help the user keep the call believable while staying calm.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <Badge key={prompt} tone="neutral" className="whitespace-normal text-left">
            {prompt}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
