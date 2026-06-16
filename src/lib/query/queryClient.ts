import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export const queryKeys = {
  modules: ['modules'] as const,
  records: (moduleId: string) => ['records', moduleId] as const,
  record: (moduleId: string, id: string) => ['records', moduleId, id] as const,
  audit: ['audit'] as const,
  notifications: ['notifications'] as const,
};
