const DISEASES = ['Hypertension', 'Diabetes Type II', 'Asthma', 'Migraine',
  'Arthritis', 'COPD', 'Pneumonia', 'Appendicitis', 'Gastritis', 'Anaemia'];
const DOCTORS = ['Dr. Ramesh Kumar', 'Dr. Priya Nair', 'Dr. Arjun Mehta',
  'Dr. Sunita Rao', 'Dr. Vikram Singh'];
const WARDS = ['Cardiology', 'General Medicine', 'Neurology', 'Orthopaedics', 'Pulmonology'];
const STATUSES = ['Stable', 'Critical', 'Under Observation', 'Recovering', 'Discharged'];

const PATIENTS_DB = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: ['Arjun Sharma', 'Meena Pillai', 'Ravi Krishnan', 'Sunita Gupta', 'Anil Verma',
    'Kavitha Nair', 'Mohammed Rafi', 'Deepa Menon', 'Suresh Patel', 'Lakshmi Iyer'][i],
  age: [45, 32, 67, 28, 54, 41, 73, 36, 58, 49][i],
  disease: DISEASES[i],
  doctorAssigned: DOCTORS[i % DOCTORS.length],
  ward: WARDS[i % WARDS.length],
  status: STATUSES[i % STATUSES.length],
  admittedOn: new Date(Date.now() - (i + 1) * 86400000 * 3).toLocaleDateString('en-IN'),
  bloodGroup: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-', 'A+', 'B+'][i],
  phone: `+91 98${String(i + 1).padStart(2, '0')} ${String((i + 1) * 11111).slice(0, 5)}`,
  vitals: {
    bp: `${110 + i * 3}/${70 + i * 2}`,
    pulse: 68 + i * 2,
    spo2: 97 - (i % 3),
    temp: (98.4 + i * 0.1).toFixed(1),
  },
  notes: `Patient reports ${['mild', 'moderate', 'severe'][i % 3]} symptoms. Under regular monitoring.`,
}));

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export async function fetchPatientsAPI({ limit = 10 } = {}) {
  await delay(900);
  if (Math.random() < 0.05) throw new Error('Network error: could not fetch patients');
  return PATIENTS_DB.slice(0, limit);
}

export async function submitPatientAPI(data) {
  await delay(700);
  if (Math.random() < 0.15) throw new Error('Server error: submission failed');
  return { success: true, id: Date.now(), ...data };
}

export async function fetchPatientDetailsAPI(patientId) {
  const latency = 600 + Math.random() * 800;
  await delay(latency);
  const patient = PATIENTS_DB.find((p) => p.id === Number(patientId));
  if (!patient) throw new Error(`Patient #${patientId} not found`);
  return patient;
}
