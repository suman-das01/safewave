export type GuardianWatchState =
  | 'overview'
  | 'safe'
  | 'journey'
  | 'warning'
  | 'escalation'
  | 'resolution';

export type GuardianTimelineItem = {
  label: string;
  detail: string;
  state: 'complete' | 'current' | 'pending';
};

export type GuardianContactReaction = {
  name: string;
  role: string;
  state: 'ready' | 'viewing' | 'responded' | 'muted';
  detail: string;
};
