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
    async findAll(filters: any = {}) {
        const { data } = await apiClient.get('/vacancies', { params: filters });
        return data;
    },
    async findOne(id: string) {
        const { data } = await apiClient.get(`/vacancies/${id}`);
        return data;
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
