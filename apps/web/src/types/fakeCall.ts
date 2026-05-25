export type FakeCallState =
  | 'incoming'
  | 'ongoing'
  | 'silent-escape'
  | 'destination'
  | 'dismissal'
  | 'return-home';

export type FakeDestinationShortcut = {
  label: string;
  detail: string;
  tone: 'neutral' | 'primary' | 'success';
};
