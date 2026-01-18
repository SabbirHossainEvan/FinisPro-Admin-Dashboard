/**
 * useCompanies Hook
 * 
 * Custom hook for fetching and managing companies data.
 */

import { useQuery, useMutation } from '@/shared/hooks';
import { companyService } from '@/services';
import type { Company } from '@/shared/types';

export function useCompanies() {
    const query = useQuery(
        'companies',
        () => companyService.getCompanies(),
        {
            refetchOnMount: true,
            staleTime: 5 * 60 * 1000,
        }
    );

    return {
        companies: query.data || [],
        isLoading: query.isLoading,
        error: query.error,
        refetch: query.refetch,
    };
}

export function useCompany(id: string) {
    const query = useQuery(
        `company-${id}`,
        () => companyService.getCompany(id),
        {
            enabled: !!id,
        }
    );

    return {
        company: query.data,
        isLoading: query.isLoading,
        error: query.error,
        refetch: query.refetch,
    };
}

export function useCreateCompany() {
    const mutation = useMutation(
        (data: Partial<Company>) => companyService.createCompany(data)
    );

    return {
        createCompany: mutation.mutateAsync,
        isCreating: mutation.isLoading,
        error: mutation.error,
    };
}
