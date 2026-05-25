import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ROUTES } from '@/constants/routes';
import { QUICK_ESCAPE_SHORTCUTS } from '../data';

export function FakeCallQuickShortcuts() {
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {QUICK_ESCAPE_SHORTCUTS.map((shortcut) => (
        <Card key={shortcut.label} className="space-y-3 p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-base font-semibold text-text">{shortcut.label}</div>
              <div className="text-sm text-muted">Quick-access emergency shortcut</div>
            </div>
            <Badge tone="neutral">Shortcut</Badge>
          </div>
          <div className="text-sm leading-6 text-muted">{shortcut.detail}</div>
          <Link className="text-sm font-semibold text-primary hover:underline" to={shortcut.href || ROUTES.future.home}>
            Open shortcut
          </Link>
        </Card>
      ))}
    </div>
  );
}
