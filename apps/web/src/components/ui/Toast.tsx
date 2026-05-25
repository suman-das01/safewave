import { cn } from '@/lib/cn';

export type ToastTone = 'neutral' | 'success' | 'warning' | 'danger';

export type ToastMessage = {
  id: string;
  title: string;
  description?: string;
  tone?: ToastTone;
};

type ToastProps = ToastMessage & {
  onDismiss?: (id: string) => void;
};

const toastStyles: Record<ToastTone, string> = {
  neutral: 'border-border bg-surface text-text',
  success: 'border-success/20 bg-success/10 text-success',
  warning: 'border-warning/20 bg-warning/10 text-warning',
  danger: 'border-danger/20 bg-danger/10 text-danger',
};

export function Toast({ id, title, description, tone = 'neutral', onDismiss }: ToastProps) {
  return (
    <div className={cn('pointer-events-auto w-full max-w-sm rounded-2xl border px-4 py-3 shadow-float backdrop-blur-xl', toastStyles[tone])} role="status">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="text-sm font-semibold">{title}</div>
          {description ? <div className="text-sm leading-6 opacity-90">{description}</div> : null}
        </div>
        {onDismiss ? (
          <button className="text-xs font-semibold opacity-70 transition-opacity hover:opacity-100" onClick={() => onDismiss(id)}>
            Dismiss
          </button>
        ) : null}
      </div>
    </div>
  );
}
