# MedSaga – Healthcare Doctor Dashboard

A Hospital Management Dashboard built with **React + Redux + Redux-Saga** demonstrating three advanced middleware patterns.

## Tech Stack
- React 18, Redux 5, Redux-Saga 1.3
- Pure CSS (no UI library)
- Mock API with simulated latency & failure rates

---

## Feature 1 – Pagination Performance Optimization

**Problem:** Fetching data on every page change wastes bandwidth and adds latency.

**Solution:** Fetch 10 records once; store all in Redux; slice in the selector.

```
dispatch(FETCH_PATIENTS)
      ↓
fetchPatientsSaga (called ONCE via takeLatest)
      ↓
fetchPatientsAPI({ limit: 10 })   ← single API call
      ↓
put(SET_PATIENTS)  →  store.patients = [10 records]
      ↓
selectCurrentPagePatients  ←  slices by (page-1)*5 : page*5
      ↓
UI Page 1 → records 0–4   (no API call)
UI Page 2 → records 5–9   (no API call)
```

**Key files:**
- `src/redux/saga.js` – `fetchPatientsSaga`
- `src/redux/reducer.js` – `selectCurrentPagePatients`, `selectTotalPages`
- `src/components/PatientList.js` – dispatches `setPage(n)`; Redux selector handles slicing

---

## Feature 2 – Offline Form Submission Queue

**Problem:** Network unavailability causes form submissions to fail silently.

**Solution:** Check `navigator.onLine` in saga; queue to Redux if offline; auto-flush on reconnect.

```
Submit Form
    ↓
submitPatientFormSaga
    ↓
isOnline? ─── YES ──→ submitPatientAPI()  →  SUBMIT_FORM_SUCCESS
    │
   NO
    ↓
put(QUEUE_PATIENT_FORM)  →  offlineQueue = [...items]
    ↓
[network returns]  →  SET_NETWORK_STATUS(true)
    ↓
watchNetworkStatusSaga  →  flushOfflineQueueSaga
    ↓
iterate queue → submitPatientAPI() per item → QUEUE_ITEM_SUBMITTED
```

**Key files:**
- `src/redux/saga.js` – `submitPatientFormSaga`, `flushOfflineQueueSaga`, `watchNetworkStatusSaga`
- `src/hooks/useNetworkStatus.js` – `window.addEventListener('online'/'offline')`
- `src/components/PatientForm.js` – displays queue, online status banner

---

## Feature 3 – API Request Cancellation

**Problem:** Rapidly switching patients triggers multiple concurrent API calls; stale data can overwrite fresh data.

**Solution:** `takeLatest` automatically cancels the previous in-flight saga before starting the new one. `race()` adds an 8-second timeout guard.

```
Doctor clicks Patient A  →  FETCH_PATIENT_DETAILS(1)  →  saga starts
Doctor clicks Patient B  →  FETCH_PATIENT_DETAILS(2)
                                    ↓
                        takeLatest cancels saga for Patient A
                                    ↓
                        Only Patient B saga completes
                                    ↓
                        race({ data: call(API), timeout: delay(8000) })
                                    ↓
                        SET_PATIENT_DETAILS(patientB)
```

**Key files:**
- `src/redux/saga.js` – `fetchPatientDetailsSaga` with `race()`, registered via `takeLatest`
- `src/components/PatientDetails.js` – shows loading state with cancel hint

---

## Project Structure

```
src/
├── redux/
│   ├── actions.js      ← All action type constants + action creators
│   ├── reducer.js      ← State shape, reducers, memoised selectors
│   ├── saga.js         ← All watcher + worker sagas
│   └── store.js        ← createStore + sagaMiddleware + DevTools
├── components/
│   ├── PatientList.js  ← Feature 1: paginated list
│   ├── PatientForm.js  ← Feature 2: offline-aware registration form
│   └── PatientDetails.js ← Feature 3: cancellable detail view
├── api/
│   └── mockApi.js      ← Simulated API with latency + failure rates
├── hooks/
│   └── useNetworkStatus.js ← online/offline event → Redux dispatch
└── App.js / App.css
```

---

## Running Locally

```bash
npm install
npm start
```

## Testing the Features

| Feature | How to test |
|---|---|
| Pagination cache | Load list → click Next Page → observe no network request in DevTools |
| Offline queue | Open DevTools → Network tab → set "Offline" → submit form → restore network |
| Request cancellation | Click one patient row → immediately click another → only second loads |

