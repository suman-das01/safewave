export type JourneyFlowState =
  | 'setup'
  | 'destination'
  | 'guardian'
  | 'start'
  | 'progress'
  | 'eta'
  | 'warning'
  | 'tracking'
  | 'check-in'
  | 'unsafe-route'
  | 'arrival'
  | 'completed'
  | 'monitoring'
  | 'timeline'
  | 'return-home';

export type JourneyTimelineItem = {
  label: string;
  detail: string;
  time: string;
  state: 'complete' | 'current' | 'pending';
};

export type TrustedJourneyContact = {
  name: string;
  relation: string;
  tone: 'neutral' | 'primary' | 'success';
};
