/**
 * Application Providers
 * 
 * Centralized provider configuration for the entire app.
 * Add new context providers here to keep App.tsx clean.
 */

import { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from '@/shared/components/ui/ErrorBoundary';
import { DashboardLayout } from '@/shared/components/layout/DashboardLayout';

import { HelmetProvider } from 'react-helmet-async';

interface AppProvidersProps {
    children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
    return (
        <HelmetProvider>
            <ErrorBoundary>
                <BrowserRouter>
                    <DashboardLayout>
                        {children}
                    </DashboardLayout>
                </BrowserRouter>
            </ErrorBoundary>
        </HelmetProvider>
    );
}
