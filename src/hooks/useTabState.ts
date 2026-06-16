import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTabStore } from '../stores/tabStore';

export function useTabState<T extends Record<string, string>>(key: string, initialState: T) {
  const location = useLocation();
  const saveTabState = useTabStore((state) => state.saveTabState);
  const saved = useTabStore((state) => state.tabs.find((tab) => tab.path === location.pathname)?.state?.[key]) as T | undefined;
  const [value, setValue] = useState<T>(saved ?? initialState);

  useEffect(() => {
    saveTabState(location.pathname, { [key]: value });
  }, [key, location.pathname, saveTabState, value]);

  return [value, setValue] as const;
}
