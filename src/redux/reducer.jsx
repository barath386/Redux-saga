import {
  SET_PATIENTS, SET_PATIENTS_LOADING, SET_PATIENTS_ERROR, SET_PAGE,
  QUEUE_PATIENT_FORM, SUBMIT_FORM_SUCCESS, SUBMIT_FORM_ERROR,
  QUEUE_ITEM_SUBMITTED, SET_FORM_LOADING, SET_NETWORK_STATUS,
  SET_PATIENT_DETAILS, SET_DETAILS_LOADING, SET_DETAILS_ERROR, CLEAR_PATIENT_DETAILS,
} from './actions';

const PAGE_SIZE = 5;

const initialState = {
  patients: [],
  patientsLoading: false,
  patientsError: null,
  currentPage: 1,
  pageSize: PAGE_SIZE,
  offlineQueue: [],
  formLoading: false,
  formError: null,
  formSuccess: false,
  isOnline: navigator.onLine,
  selectedPatient: null,
  detailsLoading: false,
  detailsError: null,
};

export default function reducer(state = initialState, action) {
  switch (action.type) {

    case SET_PATIENTS_LOADING:
      return { ...state, patientsLoading: action.payload, patientsError: null };
    case SET_PATIENTS:
      return { ...state, patients: action.payload, patientsLoading: false, currentPage: 1 };
    case SET_PATIENTS_ERROR:
      return { ...state, patientsError: action.payload, patientsLoading: false };
    case SET_PAGE:
      return { ...state, currentPage: action.payload };

    case SET_FORM_LOADING:
      return { ...state, formLoading: action.payload, formError: null, formSuccess: false };

    // ✅ FIX: New patient patients array-la add aaum
    case SUBMIT_FORM_SUCCESS: {
      const newPatient = {
        ...action.payload,
        id: Date.now(),
        status: 'Under Observation',
        ward: 'General Medicine',
        admittedOn: new Date().toLocaleDateString('en-IN'),
        bloodGroup: 'Unknown',
        phone: 'N/A',
        vitals: { bp: 'N/A', pulse: 'N/A', spo2: 'N/A', temp: 'N/A' },
        notes: 'Newly registered patient. Awaiting initial assessment.',
      };
      return {
        ...state,
        formLoading: false,
        formSuccess: true,
        formError: null,
        patients: [...state.patients, newPatient], // ✅ list-la add
      };
    }

    case SUBMIT_FORM_ERROR:
      return { ...state, formLoading: false, formError: action.payload, formSuccess: false };

    case QUEUE_PATIENT_FORM:
      return {
        ...state,
        formLoading: false,
        offlineQueue: [
          ...state.offlineQueue,
          { ...action.payload, id: Date.now(), queuedAt: new Date().toISOString() },
        ],
      };

    // ✅ FIX: Offline queue flush aaum pothu um list-la add aaum
    case QUEUE_ITEM_SUBMITTED: {
      const submittedItem = state.offlineQueue.find((item) => item.id === action.payload);
      const newPatient = submittedItem ? {
        ...submittedItem,
        status: 'Under Observation',
        ward: 'General Medicine',
        admittedOn: new Date().toLocaleDateString('en-IN'),
        bloodGroup: 'Unknown',
        phone: 'N/A',
        vitals: { bp: 'N/A', pulse: 'N/A', spo2: 'N/A', temp: 'N/A' },
        notes: 'Registered via offline queue. Awaiting initial assessment.',
      } : null;
      return {
        ...state,
        offlineQueue: state.offlineQueue.filter((item) => item.id !== action.payload),
        patients: newPatient ? [...state.patients, newPatient] : state.patients,
      };
    }

    case 'RESET_FORM_SUCCESS':
      return { ...state, formSuccess: false };

    case SET_NETWORK_STATUS:
      return { ...state, isOnline: action.payload };

    case SET_DETAILS_LOADING:
      return { ...state, detailsLoading: action.payload, detailsError: null };
    case SET_PATIENT_DETAILS:
      return { ...state, selectedPatient: action.payload, detailsLoading: false };
    case SET_DETAILS_ERROR:
      return { ...state, detailsError: action.payload, detailsLoading: false };
    case CLEAR_PATIENT_DETAILS:
      return { ...state, selectedPatient: null, detailsLoading: false, detailsError: null };

    default:
      return state;
  }
}

export const selectCurrentPagePatients = (state) => {
  const { patients, currentPage, pageSize } = state;
  const start = (currentPage - 1) * pageSize;
  return patients.slice(start, start + pageSize);
};

export const selectTotalPages = (state) =>
  Math.ceil(state.patients.length / state.pageSize);