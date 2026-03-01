import { createContext, useContext, useState, useEffect } from 'react';
import { getMe } from '../../services/auth';
import { login as apiLogin, register as apiRegister } from '../../services/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    // On mount, restore user session if token exists
    useEffect(() => {
        const initAuth = async () => {
            const savedToken = localStorage.getItem('token');
            if (savedToken) {
                try {
                    const userData = await getMe();
                    setUser(userData);
                    setToken(savedToken);
                } catch {
                    localStorage.removeItem('token');
                    setToken(null);
                    setUser(null);
                }
            }
            setLoading(false);
        };
        initAuth();
    }, []);

    const login = async (email, password) => {
        const data = await apiLogin(email, password);
        const { access_token } = data;
        localStorage.setItem('token', access_token);
        setToken(access_token);
        const userData = await getMe();
        setUser(userData);
        return userData;
    };

    const register = async (email, password) => {
        await apiRegister(email, password);
        return login(email, password);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
