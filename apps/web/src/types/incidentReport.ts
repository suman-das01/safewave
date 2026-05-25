export type IncidentReportFlowStage = 'summary' | 'vault' | 'writing' | 'review' | 'export';

export type IncidentTimelineItem = {
  label: string;
  detail: string;
  time: string;
  state: 'complete' | 'current' | 'pending';
};

export type EvidenceRecord = {
  title: string;
  detail: string;
  tone: 'neutral' | 'primary' | 'success';
};
