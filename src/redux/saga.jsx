import {
  call, put, takeLatest, takeEvery, take, fork, cancel,
  delay, select, race, all,
} from 'redux-saga/effects';
import {
  FETCH_PATIENTS, SUBMIT_PATIENT_FORM, FLUSH_OFFLINE_QUEUE,
  FETCH_PATIENT_DETAILS, SET_NETWORK_STATUS,
  setPatients, setPatientsLoading, setPatientsError,
  submitFormSuccess, submitFormError, queuePatientForm,
  queueItemSubmitted, setFormLoading,
  setPatientDetails, setDetailsLoading, setDetailsError,
} from './actions';
import { fetchPatientsAPI, submitPatientAPI, fetchPatientDetailsAPI } from '../api/mockApi';


// FEATURE 1 – Pagination Performance Optimization
// Fetches 10 records from API once; stores all in Redux; UI slices into pages

function* fetchPatientsSaga() {
  try {
    yield put(setPatientsLoading(true));
    // API called ONCE with limit=10; subsequent page changes need no API call
    const patients = yield call(fetchPatientsAPI, { limit: 10 });
    yield put(setPatients(patients));
  } catch (error) {
    yield put(setPatientsError(error.message || 'Failed to fetch patients'));
  }
}


// FEATURE 2 – Offline Form Submission Queue
// Online  → immediate API call
// Offline → push to Redux offlineQueue; flush when network returns

function* submitPatientFormSaga({ payload }) {
  const isOnline = yield select((state) => state.isOnline);

  if (!isOnline) {
    // Save to offline queue – will be flushed when network returns
    yield put(queuePatientForm(payload));
    return;
  }

  try {
    yield put(setFormLoading(true));
    yield call(submitPatientAPI, payload);
    yield put(submitFormSuccess(payload));
  } catch (error) {
    yield put(submitFormError(error.message || 'Submission failed'));
  }
}

function* flushOfflineQueueSaga() {
  const queue = yield select((state) => state.offlineQueue);
  if (!queue.length) return;

  for (const item of queue) {
    try {
      yield call(submitPatientAPI, item);
      yield put(queueItemSubmitted(item.id));
      yield delay(300); // stagger requests
    } catch (err) {
      // Keep item in queue; will retry on next flush
      console.warn('Queue flush failed for item', item.id, err);
    }
  }
}

// When network comes back online, auto-flush
function* watchNetworkStatusSaga() {
  while (true) {
    const { payload: isOnline } = yield take(SET_NETWORK_STATUS);
    if (isOnline) {
      yield call(flushOfflineQueueSaga);
    }
  }
}


// FEATURE 3 – API Request Cancellation (takeLatest pattern)
// If doctor switches patients quickly, the previous in-flight request is
// automatically cancelled by takeLatest before the new one starts.

function* fetchPatientDetailsSaga({ payload: patientId }) {
  try {
    yield put(setDetailsLoading(true));

    // race() demonstrates explicit timeout / cancellation awareness
    const { data, timeout } = yield race({
      data: call(fetchPatientDetailsAPI, patientId),
      timeout: delay(8000),
    });

    if (timeout) {
      yield put(setDetailsError('Request timed out. Please try again.'));
    } else {
      yield put(setPatientDetails(data));
    }
  } catch (error) {
    yield put(setDetailsError(error.message || 'Failed to load patient details'));
  }
}


// ROOT SAGA – Watcher sagas

export default function* rootSaga() {
  yield all([
    // takeLatest: only the latest FETCH_PATIENTS dispatch runs (cancels previous)
    takeLatest(FETCH_PATIENTS, fetchPatientsSaga),

    // takeEvery: every form submit is processed
    takeEvery(SUBMIT_PATIENT_FORM, submitPatientFormSaga),

    // takeEvery: explicit queue flush trigger
    takeEvery(FLUSH_OFFLINE_QUEUE, flushOfflineQueueSaga),

    // takeLatest: only the last patient details request survives (cancels prior)
    takeLatest(FETCH_PATIENT_DETAILS, fetchPatientDetailsSaga),

    // fork: always-on network watcher
    fork(watchNetworkStatusSaga),
  ]);
}
