import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatients, setPage, fetchPatientDetails, setPatientDetails } from '../redux/actions';
import { selectCurrentPagePatients, selectTotalPages } from '../redux/reducer';
import {
  Panel, PanelHeader, PanelTitle, PanelSubtitle,
  CacheBadge, CacheDot, SkeletonWrapper, SkeletonRow,
  SkeletonAvatar, SkeletonLines, SkeletonLine, ErrorBox,
  RetryBtn, PatientRows, PatientRow, PatientAvatar,
  PatientInfo, PatientName, PatientMeta, PatientRight,
  StatusPill, DoctorName, Pagination, PageBtn, PageInfo,
  PageDot, IconBtn,
} from '../styles';

const STATUS_COLOR = {
  Stable: '#22c55e',
  Critical: '#ef4444',
  'Under Observation': '#f59e0b',
  Recovering: '#3b82f6',
  Discharged: '#8b5cf6',
};

export default function PatientList({ onSelectPatient }) {
  const dispatch = useDispatch();
  const patients = useSelector(selectCurrentPagePatients);
  const totalPages = useSelector(selectTotalPages);
  const currentPage = useSelector((s) => s.currentPage);
  const loading = useSelector((s) => s.patientsLoading);
  const error = useSelector((s) => s.patientsError);
  const totalCached = useSelector((s) => s.patients.length);
  const selectedId = useSelector((s) => s.selectedPatient?.id);

  useEffect(() => {
    if (totalCached === 0) dispatch(fetchPatients());
  }, []);

  const handleRefetch = () => dispatch(fetchPatients());

  const handleRowClick = (patient) => {
    if (patient.id > 10) {
      dispatch(setPatientDetails(patient));
    } else {
      dispatch(fetchPatientDetails(patient.id));
    }
    onSelectPatient && onSelectPatient(patient);
  };

  return (
    <Panel>
      <PanelHeader>
        <div>
          <PanelTitle>Patient Census</PanelTitle>
          <PanelSubtitle>
            {totalCached > 0 ? (
              <span>
                Showing <strong>{patients.length}</strong> of{' '}
                <strong>{totalCached}</strong> cached — no re-fetch on page turn
              </span>
            ) : 'Loading patient data...'}
          </PanelSubtitle>
        </div>
        <IconBtn onClick={handleRefetch} title="Refresh">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M23 4v6h-6M1 20v-6h6" />
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
          </svg>
        </IconBtn>
      </PanelHeader>

      {totalCached > 0 && (
        <CacheBadge>
          <CacheDot /> {totalCached} records cached in Redux store
        </CacheBadge>
      )}

      {loading && (
        <SkeletonWrapper>
          {[1, 2, 3, 4, 5].map((i) => (
            <SkeletonRow key={i}>
              <SkeletonAvatar />
              <SkeletonLines>
                <SkeletonLine width="60%" />
                <SkeletonLine width="40%" />
              </SkeletonLines>
            </SkeletonRow>
          ))}
        </SkeletonWrapper>
      )}

      {error && !loading && (
        <ErrorBox>
          <span>⚠ {error}</span>
          <RetryBtn onClick={handleRefetch}>Retry</RetryBtn>
        </ErrorBox>
      )}

      {!loading && !error && (
        <PatientRows>
          {patients.map((p) => (
            <PatientRow
              key={p.id}
              selected={selectedId === p.id}
              onClick={() => handleRowClick(p)}
            >
              <PatientAvatar>{p.name.charAt(0)}</PatientAvatar>
              <PatientInfo>
                <PatientName>{p.name}</PatientName>
                <PatientMeta>{p.age}y &bull; {p.disease} &bull; {p.ward}</PatientMeta>
              </PatientInfo>
              <PatientRight>
                <StatusPill
                  bg={(STATUS_COLOR[p.status] || '#888') + '22'}
                  color={STATUS_COLOR[p.status] || '#888'}
                  borderColor={(STATUS_COLOR[p.status] || '#888') + '55'}
                >
                  {p.status}
                </StatusPill>
                <DoctorName>{p.doctorAssigned}</DoctorName>
              </PatientRight>
            </PatientRow>
          ))}
        </PatientRows>
      )}

      {totalPages > 1 && !loading && (
        <Pagination>
          <PageBtn disabled={currentPage === 1} onClick={() => dispatch(setPage(currentPage - 1))}>
            ← Prev
          </PageBtn>
          <PageInfo>
            {Array.from({ length: totalPages }, (_, i) => (
              <PageDot key={i} active={currentPage === i + 1} onClick={() => dispatch(setPage(i + 1))}>
                {i + 1}
              </PageDot>
            ))}
          </PageInfo>
          <PageBtn disabled={currentPage === totalPages} onClick={() => dispatch(setPage(currentPage + 1))}>
            Next →
          </PageBtn>
        </Pagination>
      )}
    </Panel>
  );
}