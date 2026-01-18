/**
 * useProjects Hook
 * 
 * Custom hook for fetching and managing projects data.
 * Replaces the old ProjectContext with a cleaner, API-ready approach.
 */

import { useQuery, useMutation } from '@/shared/hooks';
import { projectService } from '@/services';
import type { Project } from '@/shared/types';

export function useProjects() {
    const query = useQuery(
        'projects',
        () => projectService.getProjects(),
        {
            refetchOnMount: true,
            refetchOnWindowFocus: false,
            staleTime: 5 * 60 * 1000, // 5 minutes
        }
    );

    return {
        projects: query.data || [],
        isLoading: query.isLoading,
        error: query.error,
        refetch: query.refetch,
    };
}

export function useProject(id: string) {
    const query = useQuery(
        `project-${id}`,
        () => projectService.getProject(id),
        {
            enabled: !!id,
            refetchOnMount: true,
        }
    );

    return {
        project: query.data,
        isLoading: query.isLoading,
        error: query.error,
        refetch: query.refetch,
    };
}

export function useCreateProject() {
    const mutation = useMutation(
        (data: Partial<Project>) => projectService.createProject(data),
        {
            onSuccess: () => {
                // Invalidate projects cache to refetch
                // In a real app with React Query, this would be automatic
                console.log('Project created successfully');
            },
        }
    );

    return {
        createProject: mutation.mutateAsync,
        isCreating: mutation.isLoading,
        error: mutation.error,
    };
}

export function useUpdateProject() {
    const mutation = useMutation(
        ({ id, data }: { id: string; data: Partial<Project> }) =>
            projectService.updateProject(id, data),
        {
            onSuccess: () => {
                console.log('Project updated successfully');
            },
        }
    );

    return {
        updateProject: (id: string, data: Partial<Project>) =>
            mutation.mutateAsync({ id, data }),
        isUpdating: mutation.isLoading,
        error: mutation.error,
    };
}

export function useDeleteProject() {
    const mutation = useMutation(
        (id: string) => projectService.deleteProject(id),
        {
            onSuccess: () => {
                console.log('Project deleted successfully');
            },
        }
    );

    return {
        deleteProject: mutation.mutateAsync,
        isDeleting: mutation.isLoading,
        error: mutation.error,
    };
}
