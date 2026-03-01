import api from './api';

/**
 * Fetch movies, optionally filtered by city/location
 */
export async function getMovies(city) {
    const params = city ? { location: city } : {};
    const response = await api.get('/movies/', { params });
    return response.data;
}

/**
 * Fetch a single movie by ID
 */
export async function getMovie(id) {
    const response = await api.get(`/movies/${id}`);
    return response.data;
}
