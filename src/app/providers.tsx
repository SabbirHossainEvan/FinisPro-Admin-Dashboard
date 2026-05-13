/**
 * Application Providers
 * 
 * Centralized provider configuration for the entire app.
 * Add new context providers here to keep App.tsx clean.
 */

import { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ErrorBoundary } from '@/shared/components/ui/ErrorBoundary';
import { DashboardLayout } from '@/shared/components/layout/DashboardLayout';
import { HelmetProvider } from 'react-helmet-async';
import { store } from '@/store';

interface AppProvidersProps {
    children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
    return (
        <Provider store={store}>
            <HelmetProvider>
                <ErrorBoundary>
                    <BrowserRouter>
                        <DashboardLayout>
                            {children}
                        </DashboardLayout>
                    </BrowserRouter>
                </ErrorBoundary>
            </HelmetProvider>
        </Provider>
    );
}
