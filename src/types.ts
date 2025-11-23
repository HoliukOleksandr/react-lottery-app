export interface User {
    id: number; name: string; email: string;
    role: 'admin' | 'customer'; avatar: string;
    password?: string; dob?: string; phone?: string;
}
export interface UserCredentials { email: string; password?: string; }
export interface AuthResponse { access_token: string; refresh_token: string; }