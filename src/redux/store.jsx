import { legacy_createStore as createStore, applyMiddleware, compose } from 'redux';
import createSagaMiddleware from 'redux-saga';
import reducer from './reducer';
import rootSaga from './saga';

// Step 1: Saga middleware create
const sagaMiddleware = createSagaMiddleware();

// Step 2: Redux DevTools — window check with fallback
const composeEnhancers =
  (typeof window !== 'undefined' &&
    typeof window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ !== 'undefined' &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  compose;

// Step 3: Store create
const store = createStore(
  reducer,
  composeEnhancers(applyMiddleware(sagaMiddleware))
);

// Step 4: Root saga run
sagaMiddleware.run(rootSaga);

export default store;