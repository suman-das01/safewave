export type RecoveryState =
  | 'landing'
  | 'safe-now'
  | 'summary'
  | 'reassurance'
  | 'stabilization'
  | 'breathing'
  | 'evidence'
  | 'notes'
  | 'recommendations'
  | 'return-home'
  | 'support'
  | 'timeline';

export type RecoveryTimelineItem = {
  label: string;
  detail: string;
  state: 'complete' | 'current' | 'pending';
};
