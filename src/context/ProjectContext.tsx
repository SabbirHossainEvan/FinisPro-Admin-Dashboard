import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Project } from '../lib/types';
import { mockProjects } from '../lib/mockData';

interface ProjectContextType {
    projects: Project[];
    addProject: (project: Project) => void;
    updateProject: (id: string, updates: Partial<Project>) => void;
    getProject: (id: string) => Project | undefined;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
    const [projects, setProjects] = useState<Project[]>(mockProjects);

    const addProject = (project: Project) => {
        setProjects(prev => [project, ...prev]);
    };

    const updateProject = (id: string, updates: Partial<Project>) => {
        setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    };

    const getProject = (id: string) => {
        return projects.find(p => p.id === id);
    };

    return (
        <ProjectContext.Provider value={{ projects, addProject, updateProject, getProject }}>
            {children}
        </ProjectContext.Provider>
    );
}

export function useProjects() {
    const context = useContext(ProjectContext);
    if (context === undefined) {
        throw new Error('useProjects must be used within a ProjectProvider');
    }
    return context;
}
