export type OnboardingStepId =
  | 'welcome'
  | 'intro-safety'
  | 'permission-explainer'
  | 'contacts'
  | 'safe-word'
  | 'location-permission'
  | 'notification-permission'
  | 'journey-protection'
  | 'complete';

export type OnboardingStep = {
  id: OnboardingStepId;
  title: string;
  description: string;
};

export type EmergencyContact = {
  id: string;
  name: string;
  phone: string;
  relationship: string;
};
