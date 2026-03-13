import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setNetworkStatus, flushOfflineQueue } from '../redux/actions';

export default function useNetworkStatus() {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleOnline = () => {
      dispatch(setNetworkStatus(true));
      dispatch(flushOfflineQueue());
    };
    const handleOffline = () => dispatch(setNetworkStatus(false));

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [dispatch]);
}
