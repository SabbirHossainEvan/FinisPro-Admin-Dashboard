/**
 * API Endpoints
 * 
 * Centralized definition of all API endpoints.
 * Makes it easy to update endpoints without touching service code.
 */

export const API_ENDPOINTS = {
    // AUTH
    AUTH: {
        LOGIN: '/auth/login',
        LOGOUT: '/auth/logout',
        REFRESH: '/auth/refresh',
        ME: '/auth/me',
    },

    // PROJECTS
    PROJECTS: {
        LIST: '/projects',
        DETAIL: (id: string) => `/projects/${id}`,
        CREATE: '/projects',
        UPDATE: (id: string) => `/projects/${id}`,
        DELETE: (id: string) => `/projects/${id}`,
        STATS: '/projects/stats',

        // Project nested resources
        FLOORS: (projectId: string) => `/projects/${projectId}/floors`,
        ROOMS: (projectId: string) => `/projects/${projectId}/rooms`,
        TASKS: (projectId: string) => `/projects/${projectId}/tasks`,
        TEAM: (projectId: string) => `/projects/${projectId}/team`,
    },

    // COMPANIES
    COMPANIES: {
        LIST: '/companies',
        DETAIL: (id: string) => `/companies/${id}`,
        CREATE: '/companies',
        UPDATE: (id: string) => `/companies/${id}`,
        DELETE: (id: string) => `/companies/${id}`,
        STATS: '/companies/stats',
        CONTACTS: (id: string) => `/companies/${id}/contacts`,
        DOCUMENTS: (id: string) => `/companies/${id}/documents`,
    },

    // WORKFORCE
    WORKFORCE: {
        LIST: '/workers',
        DETAIL: (id: string) => `/workers/${id}`,
        CREATE: '/workers',
        UPDATE: (id: string) => `/workers/${id}`,
        DELETE: (id: string) => `/workers/${id}`,
        SCHEDULE: (id: string) => `/workers/${id}/schedule`,
        DOCUMENTS: (id: string) => `/workers/${id}/documents`,
    },

    // ADMINS & MANAGERS
    ADMINS: {
        LIST: '/admins',
        DETAIL: (id: string) => `/admins/${id}`,
        CREATE: '/admins',
        UPDATE: (id: string) => `/admins/${id}`,
        DELETE: (id: string) => `/admins/${id}`,
        INVITE: '/admins/invite',
    },

    MANAGERS: {
        LIST: '/managers',
        DETAIL: (id: string) => `/managers/${id}`,
        CREATE: '/managers',
        UPDATE: (id: string) => `/managers/${id}`,
        DELETE: (id: string) => `/managers/${id}`,
    },

    // TIME TRACKING
    TIME_TRACKING: {
        ATTENDANCE: '/time-tracking/attendance',
        ADJUSTMENTS: '/time-tracking/adjustments',
        APPROVE_ADJUSTMENT: (id: string) => `/time-tracking/adjustments/${id}/approve`,
        REJECT_ADJUSTMENT: (id: string) => `/time-tracking/adjustments/${id}/reject`,
        SCHEDULES: '/time-tracking/schedules',
    },

    // PAYROLL
    PAYROLL: {
        RECORDS: '/payroll/records',
        CALCULATE: '/payroll/calculate',
        APPROVE: (id: string) => `/payroll/records/${id}/approve`,
        CONFIG: '/payroll/config',
        UPDATE_CONFIG: '/payroll/config',
    },

    // EXPENSES
    EXPENSES: {
        LIST: '/expenses',
        DETAIL: (id: string) => `/expenses/${id}`,
        APPROVE: (id: string) => `/expenses/${id}/approve`,
        REJECT: (id: string) => `/expenses/${id}/reject`,
    },

    // GEOFENCING
    GEOFENCING: {
        LIST: '/geofencing',
        CREATE: '/geofencing',
        UPDATE: (id: string) => `/geofencing/${id}`,
        DELETE: (id: string) => `/geofencing/${id}`,
        TOGGLE: (id: string) => `/geofencing/${id}/toggle`,
    },

    // CHAT
    CHAT: {
        CONVERSATIONS: '/chat/conversations',
        MESSAGES: (conversationId: string) => `/chat/conversations/${conversationId}/messages`,
        SEND: (conversationId: string) => `/chat/conversations/${conversationId}/messages`,
        MARK_READ: (conversationId: string) => `/chat/conversations/${conversationId}/read`,
    },

    // REPORTS
    REPORTS: {
        GENERATE: '/reports/generate',
        LIST: '/reports',
        DETAIL: (id: string) => `/reports/${id}`,
        DOWNLOAD: (id: string) => `/reports/${id}/download`,
    },

    // TENANTS
    TENANTS: {
        LIST: '/tenants',
        DETAIL: (id: string) => `/tenants/${id}`,
        CREATE: '/tenants',
        UPDATE: (id: string) => `/tenants/${id}`,
        SUSPEND: (id: string) => `/tenants/${id}/suspend`,
        ACTIVATE: (id: string) => `/tenants/${id}/activate`,
        BRANDING: (id: string) => `/tenants/${id}/branding`,
    },

    // SUBSCRIPTION PLANS
    SUBSCRIPTIONS: {
        LIST: '/subscriptions/plans',
        DETAIL: (id: string) => `/subscriptions/plans/${id}`,
        CREATE: '/subscriptions/plans',
        UPDATE: (id: string) => `/subscriptions/plans/${id}`,
    },

    // UPLOADS
    UPLOADS: {
        FILE: '/uploads/file',
        IMAGE: '/uploads/image',
        DOCUMENT: '/uploads/document',
    },
} as const;
