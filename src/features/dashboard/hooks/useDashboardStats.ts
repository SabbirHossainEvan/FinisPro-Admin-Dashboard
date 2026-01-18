/**
 * useDashboardStats Hook
 * 
 * Custom hook for fetching dashboard statistics.
 */

import { useQuery } from '@/shared/hooks';
import { apiService } from '@/services';
import type { DashboardStats } from '@/shared/types';

export function useDashboardStats(filter: string) {
    const query = useQuery<DashboardStats>(
        `dashboard-stats-${filter}`,
        () => (apiService as any).getDashboardStats(filter),
        {
            refetchOnWindowFocus: true,
            staleTime: 60 * 1000, // 1 minute
        }
    );

    return {
        stats: query.data,
        isLoading: query.isLoading,
        error: query.error,
        refetch: query.refetch,
    };
}
