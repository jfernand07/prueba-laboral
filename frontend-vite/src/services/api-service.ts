import apiClient from '../lib/api-client';

export interface User {
    id: string;
    email: string;
    role: string;
    name?: string;
}

export interface Technology {
    id: string;
    name: string;
}

export interface Vacancy {
    id: string;
    title: string;
    company: string;
    description: string;
    location: string;
    salaryRange: string;
    technologies: Technology[];
    seniority: string;
    maxApplicants: number;
    modality: string;
    isActive: boolean;
}

export const authService = {
    async login(credentials: any) {
        const { data } = await apiClient.post('/auth/login', credentials);
        return data;
    },
    async register(userData: any) {
        const { data } = await apiClient.post('/auth/register', userData);
        return data;
    },
};

export const vacancyService = {
    async findAll(filters?: any) {
        const params = new URLSearchParams(filters).toString();
        const { data } = await apiClient.get(`/vacancies${params ? `?${params}` : ''}`);
        return data;
    },
    async findOne(id: string) {
        const { data } = await apiClient.get(`/vacancies/${id}`);
        return data;
    },
    async create(vacancyData: any) {
        const { data } = await apiClient.post('/vacancies', vacancyData);
        return data.data || data;
    },
    async delete(id: string) {
        const { data } = await apiClient.delete(`/vacancies/${id}`);
        return data.data || data;
    },
};

export const applicationService = {
    async apply(vacancyId: string) {
        const { data } = await apiClient.post('/applications', { vacancyId });
        return data;
    },
    async findUserApplications() {
        const { data } = await apiClient.get('/applications/user');
        return data;
    },
};

export const interviewsService = {
    async findAll() {
        const { data } = await apiClient.get('/interviews');
        return data.data || data;
    },
    async getMySubscriptions() {
        const { data } = await apiClient.get('/interviews/my-subscriptions');
        return data.data || data;
    },
    async create(interviewData: any) {
        const { data } = await apiClient.post('/interviews', interviewData);
        return data.data || data;
    },
    async delete(id: string) {
        const { data } = await apiClient.delete(`/interviews/${id}`);
        return data.data || data;
    },
    async subscribe(id: string) {
        const { data } = await apiClient.post(`/interviews/${id}/subscribe`);
        return data.data || data;
    },
};

export const userService = {
    async getProfile() {
        const { data } = await apiClient.get('/users/profile');
        return data;
    },
    async toggleSubscription(isSubscribed: boolean) {
        const { data } = await apiClient.patch('/users/subscription', { isSubscribed });
        return data;
    },
};
