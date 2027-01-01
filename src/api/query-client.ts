import { QueryClient } from '@tanstack/react-query';

import { ApiError } from './client';

// PokéAPI data is effectively static, so nothing refetches once loaded.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      gcTime: 60 * 60 * 1000,
      retry: (count, error) => !(error instanceof ApiError && error.status === 404) && count < 2,
    },
  },
});
