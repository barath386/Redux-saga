import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { submitPatientForm } from '../redux/actions';
import {
  FormPanel, NetworkBar, NetDot, QueueCount,
  PanelHeader, PanelTitle, PanelSubtitle, Toast,
  RegForm, FormGroup, Label, Input, SelectInput,
  FieldError, SubmitBtn, SpinnerSm,
  QueuePanel, QueueTitle, QueueList, QueueItem,
  QueueItemName, QueueItemMeta, QueueItemTime,
  AlertOverlay, AlertBox, AlertIcon,
  AlertTitle, AlertMsg, AlertBtn,
} from '../styles';

const DOCTORS = ['Dr. Ramesh Kumar', 'Dr. Priya Nair', 'Dr. Arjun Mehta', 'Dr. Sunita Rao', 'Dr. Vikram Singh'];
const DISEASES = ['Hypertension', 'Diabetes Type II', 'Asthma', 'Migraine', 'Arthritis', 'COPD', 'Pneumonia', 'Other'];
const EMPTY = { name: '', age: '', disease: '', doctorAssigned: '' };

export default function PatientForm() {
  const dispatch = useDispatch();
  const isOnline = useSelector((s) => s.isOnline);
  const loading = useSelector((s) => s.formLoading);
  const success = useSelector((s) => s.formSuccess);
  const formError = useSelector((s) => s.formError);
  const queue = useSelector((s) => s.offlineQueue);

  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [registeredName, setRegisteredName] = useState('');

  useEffect(() => {
    if (success) {
      setShowAlert(true);
      setForm(EMPTY);
      setSubmitted(false);
      const timer = setTimeout(() => {
        dispatch({ type: 'RESET_FORM_SUCCESS' });
        setShowAlert(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Patient name is required';
    if (!form.age || isNaN(form.age) || form.age < 1 || form.age > 120) e.age = 'Enter valid age (1–120)';
    if (!form.disease) e.disease = 'Select a disease';
    if (!form.doctorAssigned) e.doctorAssigned = 'Assign a doctor';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) { setErrors(v); return; }
    setErrors({});
    setSubmitted(true);
    setRegisteredName(form.name);
    dispatch(submitPatientForm({ ...form, age: Number(form.age) }));
  };

  const change = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const closeAlert = () => {
    setShowAlert(false);
    dispatch({ type: 'RESET_FORM_SUCCESS' });
  };

  return (
    <FormPanel>

      {/* ── SUCCESS ALERT POPUP ✅ ── */}
      {showAlert && (
        <AlertOverlay>
          <AlertBox>
            <AlertIcon>✅</AlertIcon>
            <AlertTitle>Patient Registered!</AlertTitle>
            <AlertMsg>
              <strong>{registeredName}</strong> has been successfully
              registered and added to the patient list.
            </AlertMsg>
            <AlertBtn onClick={closeAlert}>OK</AlertBtn>
          </AlertBox>
        </AlertOverlay>
      )}

      {/* Network Bar */}
      <NetworkBar online={isOnline}>
        <NetDot online={isOnline} />
        {isOnline
          ? 'Online – submissions sent immediately'
          : 'Offline – submissions queued for later'}
        {queue.length > 0 && <QueueCount>{queue.length} pending</QueueCount>}
      </NetworkBar>

      <PanelHeader>
        <PanelTitle>Register Patient</PanelTitle>
        <PanelSubtitle>New admission form</PanelSubtitle>
      </PanelHeader>

      {!isOnline && submitted && (
        <Toast type="warning">
          📦 Saved to offline queue — will submit when network returns
        </Toast>
      )}

      {formError && (
        <Toast type="error">✗ {formError}</Toast>
      )}

      <RegForm onSubmit={handleSubmit} noValidate>
        <FormGroup>
          <Label>Patient Name</Label>
          <Input
            type="text"
            placeholder="Full name"
            value={form.name}
            hasError={!!errors.name}
            onChange={change('name')}
          />
          {errors.name && <FieldError>{errors.name}</FieldError>}
        </FormGroup>

        <FormGroup>
          <Label>Age</Label>
          <Input
            type="number"
            placeholder="Years"
            min="1" max="120"
            value={form.age}
            hasError={!!errors.age}
            onChange={change('age')}
          />
          {errors.age && <FieldError>{errors.age}</FieldError>}
        </FormGroup>

        <FormGroup>
          <Label>Disease / Diagnosis</Label>
          <SelectInput
            value={form.disease}
            hasError={!!errors.disease}
            onChange={change('disease')}
          >
            <option value="">Select diagnosis</option>
            {DISEASES.map((d) => <option key={d}>{d}</option>)}
          </SelectInput>
          {errors.disease && <FieldError>{errors.disease}</FieldError>}
        </FormGroup>

        <FormGroup>
          <Label>Doctor Assigned</Label>
          <SelectInput
            value={form.doctorAssigned}
            hasError={!!errors.doctorAssigned}
            onChange={change('doctorAssigned')}
          >
            <option value="">Select doctor</option>
            {DOCTORS.map((d) => <option key={d}>{d}</option>)}
          </SelectInput>
          {errors.doctorAssigned && <FieldError>{errors.doctorAssigned}</FieldError>}
        </FormGroup>

        <SubmitBtn type="submit" disabled={loading}>
          {loading && <SpinnerSm />}
          {loading ? 'Submitting…' : isOnline ? 'Register Patient' : 'Queue for Later'}
        </SubmitBtn>
      </RegForm>

      {queue.length > 0 && (
        <QueuePanel>
          <QueueTitle>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
            Offline Queue ({queue.length})
          </QueueTitle>
          <QueueList>
            {queue.map((item) => (
              <QueueItem key={item.id}>
                <QueueItemName>{item.name}</QueueItemName>
                <QueueItemMeta>{item.age}y · {item.disease}</QueueItemMeta>
                <QueueItemTime>{new Date(item.queuedAt).toLocaleTimeString()}</QueueItemTime>
              </QueueItem>
            ))}
          </QueueList>
        </QueuePanel>
      )}
    </FormPanel>
  );
}
