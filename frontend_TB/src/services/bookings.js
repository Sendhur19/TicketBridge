import api from './api';

/**
 * Create a booking for a movie. Requires auth.
 */
export async function createBooking(movieId, seatNumbers, extraData = {}) {
    const response = await api.post('/bookings/', {
        movie_id: movieId,
        seat_numbers: seatNumbers,
        ...extraData
    });
    return response.data;
}

/**
 * Get already-booked seat numbers for a specific movie (public)
 */
export async function getBookedSeats(movieId) {
    const response = await api.get('/bookings/', { params: { movie_id: movieId } });
    // Returns list of booking objects; extract confirmed seat numbers
    return response.data
        .filter((b) => b.booking_status === 'CONFIRMED')
        .map((b) => b.seat_number);
}

/**
 * Get the current user's bookings with movie details. Requires auth.
 */
export async function getMyBookings() {
    const response = await api.get('/bookings/my');
    return response.data;
}
