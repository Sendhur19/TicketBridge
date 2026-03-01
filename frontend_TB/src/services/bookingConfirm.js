import api from './api';

/**
 * Confirm a booking with extra details.
 */
export async function confirmBooking(movieId, seatNumbers, extraData = {}) {
    const response = await api.post('/bookings/confirm', {
        movie_id: movieId,
        seat_numbers: seatNumbers,
        ...extraData
    });
    return response.data;
}

/**
 * Simulate payment for a list of booking IDs.
 */
export async function simulatePayment(bookingIds) {
    const response = await api.post('/payments/simulate', bookingIds);
    return response.data;
}
