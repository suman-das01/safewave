export type SettingsFlowState =
  | 'profile'
  | 'guardians'
  | 'contacts'
  | 'sos'
  | 'pin'
  | 'privacy'
  | 'notifications'
  | 'journey'
  | 'fake-call'
  | 'evidence'
  | 'protection'
  | 'accessibility'
  | 'reassurance'
  | 'account'
  | 'return-home';

export type SafetyPreferenceItem = {
  label: string;
  detail: string;
  tone: 'neutral' | 'primary' | 'success';
};
