import React from 'react';
import { useSelector } from 'react-redux';
import {
  DetailsPanel, LoadingBox, Spinner, CancelHint,
  EmptyState, EmptyIcon, EmptyHint, ErrorBox,
  DetailsHeader, DetailsAvatar, DetailsName, DetailsId,
  StatusPill, DetailsGrid, InfoCard, InfoIcon, InfoLabel,
  InfoValue, VitalsRow, VitalCard, VitalValue, VitalLabel,
  VitalUnit, NotesBox, NotesLabel,
} from '../styles';

const STATUS_COLOR = {
  Stable: '#22c55e',
  Critical: '#ef4444',
  'Under Observation': '#f59e0b',
  Recovering: '#3b82f6',
  Discharged: '#8b5cf6',
};

export default function PatientDetails() {
  const patient = useSelector((s) => s.selectedPatient);
  const loading = useSelector((s) => s.detailsLoading);
  const error = useSelector((s) => s.detailsError);

  if (loading) return (
    <DetailsPanel>
      <LoadingBox>
        <Spinner />
        <p>Fetching patient record…</p>
        <CancelHint>Selecting another patient will cancel this request</CancelHint>
      </LoadingBox>
    </DetailsPanel>
  );

  if (error) return (
    <DetailsPanel>
      <ErrorBox>{error}</ErrorBox>
    </DetailsPanel>
  );

  if (!patient) return (
    <DetailsPanel>
      <EmptyState>
        <EmptyIcon>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </EmptyIcon>
        <p>Select a patient to view their full record</p>
        <EmptyHint>Switching patients rapidly cancels in-flight requests</EmptyHint>
      </EmptyState>
    </DetailsPanel>
  );

  const sc = STATUS_COLOR[patient.status] || '#888';

  return (
    <DetailsPanel>
      <DetailsHeader>
        <DetailsAvatar>{patient.name.charAt(0)}</DetailsAvatar>
        <div>
          <DetailsName>{patient.name}</DetailsName>
          <DetailsId>
            Patient ID #{patient.id} &bull; {patient.bloodGroup} &bull; {patient.phone}
          </DetailsId>
        </div>
        <StatusPill large bg={sc + '22'} color={sc} borderColor={sc + '55'}>
          {patient.status}
        </StatusPill>
      </DetailsHeader>

      <DetailsGrid>
        <InfoCard><InfoIcon>🎂</InfoIcon><div><InfoLabel>Age</InfoLabel><InfoValue>{patient.age} years</InfoValue></div></InfoCard>
        <InfoCard><InfoIcon>🩺</InfoIcon><div><InfoLabel>Disease</InfoLabel><InfoValue>{patient.disease}</InfoValue></div></InfoCard>
        <InfoCard><InfoIcon>🏥</InfoIcon><div><InfoLabel>Ward</InfoLabel><InfoValue>{patient.ward}</InfoValue></div></InfoCard>
        <InfoCard><InfoIcon>📅</InfoIcon><div><InfoLabel>Admitted</InfoLabel><InfoValue>{patient.admittedOn}</InfoValue></div></InfoCard>
        <InfoCard><InfoIcon>👨‍⚕️</InfoIcon><div><InfoLabel>Doctor</InfoLabel><InfoValue>{patient.doctorAssigned}</InfoValue></div></InfoCard>
        <InfoCard><InfoIcon>🩸</InfoIcon><div><InfoLabel>Blood Group</InfoLabel><InfoValue>{patient.bloodGroup}</InfoValue></div></InfoCard>
      </DetailsGrid>

      <VitalsRow>
        <VitalCard color="#ef4444">
          <VitalValue color="#ef4444">{patient.vitals.bp}</VitalValue>
          <VitalLabel>Blood Pressure</VitalLabel>
          <VitalUnit>mmHg</VitalUnit>
        </VitalCard>
        <VitalCard color="#f59e0b">
          <VitalValue color="#f59e0b">{String(patient.vitals.pulse)}</VitalValue>
          <VitalLabel>Pulse</VitalLabel>
          <VitalUnit>bpm</VitalUnit>
        </VitalCard>
        <VitalCard color="#3b82f6">
          <VitalValue color="#3b82f6">
            {patient.vitals.spo2 !== 'N/A' ? `${patient.vitals.spo2}%` : 'N/A'}
          </VitalValue>
          <VitalLabel>SpO₂</VitalLabel>
        </VitalCard>
        <VitalCard color="#22c55e">
          <VitalValue color="#22c55e">
            {patient.vitals.temp !== 'N/A' ? `${patient.vitals.temp}°F` : 'N/A'}
          </VitalValue>
          <VitalLabel>Temperature</VitalLabel>
        </VitalCard>
      </VitalsRow>

      <NotesBox>
        <NotesLabel>Clinical Notes</NotesLabel>
        <p>{patient.notes}</p>
      </NotesBox>
    </DetailsPanel>
  );
}