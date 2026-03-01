import api from './api';

/**
 * Register a new user
 */
export async function register(email, password) {
    const response = await api.post('/auth/register', { email, password, is_admin: false });
    return response.data;
}

/**
 * Login with email and password. Returns { access_token, token_type }
 */
export async function login(email, password) {
    // FastAPI OAuth2 expects form data (application/x-www-form-urlencoded)
    const params = new URLSearchParams();
    params.append('username', email);
    params.append('password', password);
    const response = await api.post('/auth/login', params, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return response.data;
}

/**
 * Get the currently authenticated user's profile
 */
export async function getMe() {
    const response = await api.get('/auth/me');
    return response.data;
}
