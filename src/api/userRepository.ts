import apiClient from './apiClient';
import type { User, UserCredentials, AuthResponse } from '../types';
type CreateUserDto = Omit<User, 'id' | 'role'> & { password?: string };
type UpdateUserDto = Partial<Omit<User, 'id' | 'role' | 'password'>>;
class UserRepository {
    async getAllUsers(): Promise<User[]> {
        const res = await apiClient.get<User[]>('/users');
        return res.data.map(user => ({ ...user, dob: '', phone: '' }));
    }
    async getUserById(id: number): Promise<User> {
        const res = await apiClient.get<User>(`/users/${id}`);
        return { ...res.data, dob: '', phone: '' };
    }
    async login(creds: UserCredentials): Promise<AuthResponse> {
        const res = await apiClient.post<AuthResponse>('/auth/login', creds);
        return res.data;
    }
    async getProfile(): Promise<User> {
        const res = await apiClient.get<User>('/auth/profile');
        return { ...res.data, dob: '', phone: '' };
    }
    async createUser(data: CreateUserDto): Promise<User> {
        const res = await apiClient.post<User>('/users/', data);
        return { ...res.data, dob: data.dob || '', phone: data.phone || '' };
    }
    async updateUser(id: number, data: UpdateUserDto): Promise<User> {
        const res = await apiClient.put<User>(`/users/${id}`, data);
        return { ...res.data, dob: data.dob || '', phone: data.phone || '' };
    }
    async deleteUser(id: number): Promise<boolean> {
        const res = await apiClient.delete(`/users/${id}`);
        return res.data;
    }
    async checkEmailAvailability(email: string): Promise<boolean> {
        try {
            const res = await apiClient.post<{ isAvailable: boolean }>('/users/is-available', { email });
            return res.data.isAvailable;
        } catch (error) { return false; }
    }
}
export const userRepository = new UserRepository();