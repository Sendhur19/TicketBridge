import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { Calendar, Clock, Ticket, MapPin, Film } from 'lucide-react';
import Navbar from '../components/Navbar';
import { getMyBookings } from '../../services/bookings';
import { useAuth } from '../context/AuthContext';

export default function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const city = localStorage.getItem('selectedCity') || 'Mumbai';
    const { user, loading: authLoading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // Wait for auth to resolve before checking
        if (authLoading) return;

        if (!user) {
            navigate('/login');
            return;
        }

        const fetchBookings = async () => {
            setLoading(true);
            setError('');
            try {
                const data = await getMyBookings();
                setBookings(data);
            } catch (err) {
                setError('Failed to load bookings. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [user, authLoading, navigate]);

    // Group bookings by booking_time + movie_id for display
    const groupedBookings = bookings.reduce((acc, b) => {
        const key = `${b.movie_id}-${b.booking_time?.slice(0, 16)}`;
        if (!acc[key]) {
            acc[key] = {
                id: b.id,
                movieTitle: b.movie?.title || `Movie #${b.movie_id}`,
                showTime: b.movie?.show_time
                    ? (() => {
                        try {
                            return new Date(`2000-01-01T${b.movie.show_time}`).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                        } catch { return b.movie.show_time; }
                    })()
                    : 'N/A',
                date: b.booking_time
                    ? new Date(b.booking_time).toLocaleDateString()
                    : 'N/A',
                imageUrl: b.movie?.image_url || '',
                seats: [b.seat_number],
                theater: b.movie?.theater_name || '',
                category: b.seat_category || 'Standard',
                price: b.price_per_ticket || 250,
                totalAmount: b.total_amount || (b.price_per_ticket || 250),
            };
        } else {
            acc[key].seats.push(b.seat_number);
            // Updating total amount if we have multiple seats in one group
            // In our system, total_amount is per seat in the DB records, but we group them here
            acc[key].totalAmount += (b.price_per_ticket || 250);
        }
        return acc;
    }, {});

    const bookingList = Object.values(groupedBookings);

    if (loading || authLoading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar city={city} />
                <div className="max-w-5xl mx-auto px-4 py-16 flex justify-center">
                    <div className="size-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar city={city} />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">My Bookings</h1>
                    <p className="text-gray-600">View all your movie bookings</p>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
                        {error}
                    </div>
                )}

                {bookingList.length === 0 ? (
                    <div className="bg-white rounded-xl p-12 text-center shadow-md">
                        <div className="flex justify-center mb-4">
                            <div className="bg-gray-100 p-4 rounded-full">
                                <Ticket className="size-12 text-gray-400" />
                            </div>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            No Bookings Yet
                        </h3>
                        <p className="text-gray-600 mb-6">
                            You haven't booked any movies yet. Start exploring!
                        </p>
                        <Link
                            to={`/movies/${city.toLowerCase()}`}
                            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                        >
                            <Film className="size-4" />
                            Browse Movies
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {bookingList.map((booking) => (
                            <div
                                key={booking.id}
                                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200"
                            >
                                <div className="flex flex-col sm:flex-row gap-4 p-5">
                                    {/* Movie Poster Thumbnail */}
                                    <div className="flex-shrink-0">
                                        <img
                                            src={
                                                booking.imageUrl ||
                                                `https://ui-avatars.com/api/?name=${encodeURIComponent(booking.movieTitle)}&size=200&background=6366f1&color=fff&bold=true&format=svg`
                                            }
                                            alt={booking.movieTitle}
                                            className="w-full sm:w-32 aspect-[2/3] object-cover rounded-lg"
                                        />
                                    </div>

                                    {/* Booking Details */}
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                                    {booking.movieTitle}
                                                </h3>
                                                <span className="inline-flex items-center px-2.5 py-1 bg-green-100 text-green-700 rounded-md text-xs font-medium">
                                                    Confirmed
                                                </span>
                                            </div>
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-3 text-sm">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Calendar className="size-4 text-indigo-600" />
                                                <span>{booking.date}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Clock className="size-4 text-indigo-600" />
                                                <span>{booking.showTime}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <MapPin className="size-4 text-indigo-600" />
                                                <span>{booking.theater || city}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Ticket className="size-4 text-indigo-600" />
                                                <span>
                                                    {booking.seats.length} Seat{booking.seats.length > 1 ? 's' : ''}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="mt-3 pt-3 border-t border-gray-100">
                                            <p className="text-sm text-gray-600">
                                                <span className="font-medium">Seats:</span>{' '}
                                                {booking.seats.join(', ')} ({booking.category})
                                            </p>
                                            <p className="text-sm font-semibold text-gray-900 mt-1">
                                                Total: ₹{booking.totalAmount}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
