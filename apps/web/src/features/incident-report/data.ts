import type { EvidenceRecord, IncidentTimelineItem } from '@/types/incidentReport';

export const INCIDENT_FLOW_STEPS = [
  { id: 'summary', title: 'Incident summary', detail: 'A structured overview of what happened and when.' },
  { id: 'vault', title: 'Evidence vault', detail: 'Protected records and secure capture placeholders.' },
  { id: 'writing', title: 'Report writing', detail: 'A calm place to write the incident account.' },
  { id: 'review', title: 'Recovery-linked review', detail: 'The report can sit beside the recovery handoff.' },
  { id: 'export', title: 'Export preview', detail: 'A placeholder for future controlled sharing.' },
] as const;

export const INCIDENT_TIMELINE: IncidentTimelineItem[] = [
  { label: 'Incident noted', detail: 'The event was captured as a private record.', time: '14:12', state: 'complete' },
  { label: 'Evidence secured', detail: 'Audio, images, and location markers are staged.', time: '14:16', state: 'current' },
  { label: 'Guardian access prepared', detail: 'Trusted contacts can review only what is allowed.', time: '14:21', state: 'pending' },
  { label: 'Recovery link ready', detail: 'The incident can move into the recovery view.', time: '14:28', state: 'pending' },
];

export const EVIDENCE_RECORDS: EvidenceRecord[] = [
  { title: 'Audio evidence placeholder', detail: 'A quiet card for future audio capture. No real recording is connected.', tone: 'primary' },
  { title: 'Image evidence placeholder', detail: 'A reserved space for still images with no cloud-style clutter.', tone: 'neutral' },
  { title: 'Timestamp + location records', detail: 'Time and place markers are summarized without exposing unnecessary detail.', tone: 'success' },
];
