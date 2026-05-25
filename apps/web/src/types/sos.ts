export type SosFlowState =
  | 'countdown'
  | 'activation-transition'
  | 'active'
  | 'guardian-notifying'
  | 'timeline'
  | 'ai-guidance'
  | 'evidence-recording'
  | 'pulse'
  | 'resolved'
  | 'recovery-transition';

export type SosTimelineItem = {
  label: string;
  detail: string;
  state: 'complete' | 'current' | 'pending';
};
