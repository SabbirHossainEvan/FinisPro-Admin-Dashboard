/**
 * Dashboard Specific Types
 */

export interface DashboardStats {
    kpis: {
        companies: string;
        projects: string;
        workforce: string;
        payroll: string;
        trends: number[];
    };
    stats: {
        attendance: number;
        alerts: number;
        revenue: number;
        trends: number[];
    };
}
