import { createContext, useState, useContext, useEffect, type ReactNode } from 'react';
import { userRepository } from '../api/userRepository';
import type { User, UserCredentials } from '../types';

interface AuthContextType {
    user: User | null; isLoading: boolean;
    login: (credentials: UserCredentials) => Promise<void>;
    logout: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('authToken');
            if (token) {
                try {
                    const profile = await userRepository.getProfile();
                    setUser(profile);
                } catch{ localStorage.removeItem('authToken'); }
            }
            setIsLoading(false);
        };
        checkAuth();
    }, []);
    const login = async (credentials: UserCredentials) => {
        const authResponse = await userRepository.login(credentials);
        localStorage.setItem('authToken', authResponse.access_token);
        const profile = await userRepository.getProfile();
        setUser(profile);
    };
    const logout = () => {
        setUser(null);
        localStorage.removeItem('authToken');
    };
    if (isLoading) {
        return <div className="text-center p-5">Завантаження...</div>;
    }
    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) throw new Error('useAuth must be used');
    return context;
};