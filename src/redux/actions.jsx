// ─── Patient List Actions ───────────────────────────────────────────────────
export const FETCH_PATIENTS = 'FETCH_PATIENTS';
export const SET_PATIENTS = 'SET_PATIENTS';
export const SET_PATIENTS_LOADING = 'SET_PATIENTS_LOADING';
export const SET_PATIENTS_ERROR = 'SET_PATIENTS_ERROR';
export const SET_PAGE = 'SET_PAGE';

// ─── Patient Form / Offline Queue Actions ───────────────────────────────────
export const SUBMIT_PATIENT_FORM = 'SUBMIT_PATIENT_FORM';
export const QUEUE_PATIENT_FORM = 'QUEUE_PATIENT_FORM';
export const SUBMIT_FORM_SUCCESS = 'SUBMIT_FORM_SUCCESS';
export const SUBMIT_FORM_ERROR = 'SUBMIT_FORM_ERROR';
export const FLUSH_OFFLINE_QUEUE = 'FLUSH_OFFLINE_QUEUE';
export const QUEUE_ITEM_SUBMITTED = 'QUEUE_ITEM_SUBMITTED';
export const SET_FORM_LOADING = 'SET_FORM_LOADING';
export const SET_NETWORK_STATUS = 'SET_NETWORK_STATUS';

// ─── Patient Details / Cancellation Actions ─────────────────────────────────
export const FETCH_PATIENT_DETAILS = 'FETCH_PATIENT_DETAILS';
export const SET_PATIENT_DETAILS = 'SET_PATIENT_DETAILS';
export const SET_DETAILS_LOADING = 'SET_DETAILS_LOADING';
export const SET_DETAILS_ERROR = 'SET_DETAILS_ERROR';
export const CLEAR_PATIENT_DETAILS = 'CLEAR_PATIENT_DETAILS';

// ─── Action Creators ─────────────────────────────────────────────────────────
export const fetchPatients = () => ({ type: FETCH_PATIENTS });
export const setPatients = (patients) => ({ type: SET_PATIENTS, payload: patients });
export const setPatientsLoading = (loading) => ({ type: SET_PATIENTS_LOADING, payload: loading });
export const setPatientsError = (error) => ({ type: SET_PATIENTS_ERROR, payload: error });
export const setPage = (page) => ({ type: SET_PAGE, payload: page });

export const submitPatientForm = (data) => ({ type: SUBMIT_PATIENT_FORM, payload: data });
export const queuePatientForm = (data) => ({ type: QUEUE_PATIENT_FORM, payload: data });
export const submitFormSuccess = (data) => ({ type: SUBMIT_FORM_SUCCESS, payload: data });
export const submitFormError = (error) => ({ type: SUBMIT_FORM_ERROR, payload: error });
export const flushOfflineQueue = () => ({ type: FLUSH_OFFLINE_QUEUE });
export const queueItemSubmitted = (id) => ({ type: QUEUE_ITEM_SUBMITTED, payload: id });
export const setFormLoading = (loading) => ({ type: SET_FORM_LOADING, payload: loading });
export const setNetworkStatus = (online) => ({ type: SET_NETWORK_STATUS, payload: online });

export const fetchPatientDetails = (id) => ({ type: FETCH_PATIENT_DETAILS, payload: id });
export const setPatientDetails = (details) => ({ type: SET_PATIENT_DETAILS, payload: details });
export const setDetailsLoading = (loading) => ({ type: SET_DETAILS_LOADING, payload: loading });
export const setDetailsError = (error) => ({ type: SET_DETAILS_ERROR, payload: error });
export const clearPatientDetails = () => ({ type: CLEAR_PATIENT_DETAILS });
