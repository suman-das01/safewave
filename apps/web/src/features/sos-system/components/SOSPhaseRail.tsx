import { cn } from '@/lib/cn';
import { SOS_PHASES } from '../data';
import type { SosFlowState } from '@/types/sos';

type SOSPhaseRailProps = {
  activeState: SosFlowState;
};

export function SOSPhaseRail({ activeState }: SOSPhaseRailProps) {
  const activeIndex = SOS_PHASES.findIndex((phase) => phase.id === activeState);

  return (
    <div className="grid gap-2 rounded-[1.5rem] border border-border/60 bg-surface/80 p-2 shadow-soft backdrop-blur-md sm:grid-cols-2 xl:grid-cols-5">
      {SOS_PHASES.map((phase, index) => {
        const active = phase.id === activeState;
        const complete = index < activeIndex;
        return (
          <div
            key={phase.id}
            className={cn(
              'rounded-[1.2rem] border px-3 py-3 transition-all duration-300 ease-out',
              active ? 'border-danger/20 bg-danger/10 text-text shadow-sm' : complete ? 'border-success/15 bg-success/8 text-text' : 'border-border/70 bg-bg/40 text-muted',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-semibold uppercase tracking-[0.2em]">{phase.title}</div>
              <div className={cn('h-2.5 w-2.5 rounded-full shadow-[0_0_12px_rgba(248,113,113,0.25)]', active ? 'bg-danger' : complete ? 'bg-success' : 'bg-border')} />
            </div>
            <p className="mt-2 text-[11px] leading-5 opacity-90">{phase.description}</p>
          </div>
        );
      })}
    </div>
  );
}
