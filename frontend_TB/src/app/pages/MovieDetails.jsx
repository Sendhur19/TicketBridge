import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Star, Clock, Calendar, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import ShowTimeButton from '../components/ShowTimeButton';
import Seat from '../components/Seat';
import { getMovie } from '../../services/movies';
import { getBookedSeats, createBooking } from '../../services/bookings';
import { useAuth } from '../context/AuthContext';

// Static show times (backend doesn't store them separately)
const showTimes = [
    { id: 1, time: '10:00 AM' },
    { id: 2, time: '01:30 PM' },
    { id: 3, time: '05:00 PM' },
    { id: 4, time: '08:30 PM' },
];

export default function MovieDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [movie, setMovie] = useState(null);
    const [loadingMovie, setLoadingMovie] = useState(true);
    const [movieError, setMovieError] = useState('');

    const [selectedShowTime, setSelectedShowTime] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [bookedSeats, setBookedSeats] = useState([]);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [bookingError, setBookingError] = useState('');

    const city = localStorage.getItem('selectedCity') || 'Mumbai';

    // Fetch movie details
    useEffect(() => {
        const fetchMovie = async () => {
            setLoadingMovie(true);
            setMovieError('');
            try {
                const data = await getMovie(parseInt(id));
                setMovie(data);
            } catch (err) {
                setMovieError('Movie not found or server error.');
            } finally {
                setLoadingMovie(false);
            }
        };
        fetchMovie();
    }, [id]);

    // Fetch booked seats whenever show time is selected
    useEffect(() => {
        if (!selectedShowTime || !id) return;
        const fetchBookedSeats = async () => {
            try {
                const seats = await getBookedSeats(parseInt(id));
                setBookedSeats(seats);
            } catch {
                setBookedSeats([]);
            }
        };
        fetchBookedSeats();
    }, [id, selectedShowTime]);

    const toggleSeat = (seatNumber) => {
        if (bookedSeats.includes(seatNumber)) return; // already booked, ignore
        setSelectedSeats((prev) =>
            prev.includes(seatNumber)
                ? prev.filter((s) => s !== seatNumber)
                : [...prev, seatNumber]
        );
    };

    const handleBooking = async () => {
        if (!selectedShowTime || selectedSeats.length === 0) return;

        if (!user) {
            navigate('/login');
            return;
        }

        setBookingLoading(true);
        setBookingError('');
        try {
            await createBooking(parseInt(id), selectedSeats);
            navigate('/bookings');
        } catch (err) {
            const detail = err?.response?.data?.detail;
            setBookingError(
                typeof detail === 'string' ? detail : 'Booking failed. Please try again.'
            );
        } finally {
            setBookingLoading(false);
        }
    };

    const getSeatCategory = (row) => {
        if (['A', 'B'].includes(row)) return { name: 'Platinum', price: 250 };
        if (['C', 'D'].includes(row)) return { name: 'Silver', price: 200 };
        return { name: 'Gold', price: 150 };
    };

    const calculateTotal = () => {
        return selectedSeats.reduce((total, seat) => {
            const row = seat[0];
            return total + getSeatCategory(row).price;
        }, 0);
    };

    const handleConfirmBooking = () => {
        if (!selectedShowTime || selectedSeats.length === 0) return;

        if (!user) {
            navigate('/login');
            return;
        }

        // Store selection details for the next page
        const bookingData = {
            movieId: id,
            movieTitle: movie.title,
            seats: selectedSeats,
            showTime: showTimes.find(s => s.id === selectedShowTime).time,
            totalAmount: calculateTotal(),
            seatDetails: selectedSeats.map(s => ({
                seatNumber: s,
                category: getSeatCategory(s[0]).name,
                price: getSeatCategory(s[0]).price
            }))
        };
        localStorage.setItem('pendingBooking', JSON.stringify(bookingData));
        navigate('/booking-details');
    };

    const totalPrice = calculateTotal();

    if (loadingMovie) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar city={city} />
                <div className="max-w-7xl mx-auto px-4 py-16 flex justify-center">
                    <div className="size-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                </div>
            </div>
        );
    }

    if (movieError || !movie) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar city={city} />
                <div className="max-w-3xl mx-auto px-4 py-16 text-center bg-white rounded-xl shadow-md mt-8">
                    <p className="text-gray-700 font-medium">{movieError || 'Movie not found.'}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar city={city} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left: Movie Poster */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                                <img
                                    src={movie.image_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(movie.title)}&size=400&background=6366f1&color=fff&bold=true&format=svg`}
                                    alt={movie.title}
                                    className="w-full aspect-[2/3] object-cover"
                                />
                                <div className="p-5">
                                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                                        {movie.title}
                                    </h2>
                                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                                        <div className="flex items-center gap-1">
                                            <Star className="size-4 text-yellow-500 fill-yellow-500" />
                                            <span className="font-semibold">
                                                {movie.rating ? `${movie.rating}/10` : 'N/A'}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock className="size-4" />
                                            {movie.duration || '2h 0m'}
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {movie.language && (
                                            <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 rounded-md text-xs font-medium">
                                                {movie.language}
                                            </span>
                                        )}
                                        {movie.genre && (
                                            <span className="px-2.5 py-1 bg-purple-100 text-purple-700 rounded-md text-xs font-medium">
                                                {movie.genre}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {movie.description}
                                    </p>
                                    {movie.theater_name && (
                                        <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
                                            <MapPin className="size-4 text-indigo-600" />
                                            <span>{movie.theater_name}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Show Times & Seats */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Show Times */}
                        <div className="bg-white rounded-xl p-6 shadow-md">
                            <div className="flex items-center gap-2 mb-4">
                                <Calendar className="size-5 text-indigo-600" />
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Select Show Time
                                </h3>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {showTimes.map((show) => (
                                    <ShowTimeButton
                                        key={show.id}
                                        time={show.time}
                                        available={movie.total_seats}
                                        selected={selectedShowTime === show.id}
                                        onClick={() => {
                                            setSelectedShowTime(show.id);
                                            setSelectedSeats([]);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Seat Selection */}
                        {selectedShowTime && (
                            <div className="bg-white rounded-xl p-6 shadow-md">
                                <div className="flex items-center gap-2 mb-4">
                                    <MapPin className="size-5 text-indigo-600" />
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Select Seats
                                    </h3>
                                </div>

                                {/* Legend */}
                                <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="size-5 bg-white border-2 border-gray-300 rounded" />
                                        <span className="text-gray-600">Available</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="size-5 bg-green-500 rounded" />
                                        <span className="text-gray-600">Selected</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="size-5 bg-gray-400 opacity-50 rounded" />
                                        <span className="text-gray-600">Booked</span>
                                    </div>
                                </div>

                                {/* Seats Grid by Categories */}
                                <div className="space-y-8 overflow-x-auto pb-4">
                                    {[
                                        { name: 'Platinum', price: 250, rows: ['A', 'B'] },
                                        { name: 'Silver', price: 200, rows: ['C', 'D'] },
                                        { name: 'Gold', price: 150, rows: ['E', 'F', 'G', 'H'] }
                                    ].map((cat) => (
                                        <div key={cat.name} className="space-y-4">
                                            <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                                                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{cat.name}</span>
                                                <span className="text-xs text-gray-400">— ₹{cat.price}</span>
                                            </div>
                                            {cat.rows.map((row) => (
                                                <div key={row} className="flex items-center gap-2">
                                                    <span className="w-6 text-sm font-semibold text-gray-600">
                                                        {row}
                                                    </span>
                                                    <div className="flex gap-2">
                                                        {[...Array(12)].map((_, i) => {
                                                            const seatNumber = `${row}${i + 1}`;
                                                            const isBooked = bookedSeats.includes(seatNumber);
                                                            return (
                                                                <Seat
                                                                    key={seatNumber}
                                                                    seatNumber={seatNumber}
                                                                    isBooked={isBooked}
                                                                    isSelected={selectedSeats.includes(seatNumber)}
                                                                    onToggle={() => toggleSeat(seatNumber)}
                                                                />
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ))}
                                </div>

                                {/* Screen Indicator at Bottom */}
                                <div className="mt-12 text-center">
                                    <div className="h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent rounded-full mb-2 max-w-md mx-auto" />
                                    <p className="text-gray-400 text-xs tracking-[0.2em] font-light">
                                        All eyes here please
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Booking Error */}
                        {bookingError && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                                {bookingError}
                            </div>
                        )}

                        {/* Booking Summary */}
                        {selectedSeats.length > 0 && (
                            <div className="bg-white rounded-xl p-6 shadow-md sticky bottom-0 z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">
                                            {selectedSeats.length} Seat{selectedSeats.length > 1 ? 's' : ''} Selected
                                        </p>
                                        <p className="text-xs text-gray-500 max-w-[200px] truncate">
                                            {selectedSeats.join(', ')}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                                        <p className="text-2xl font-bold text-indigo-600">
                                            ₹{totalPrice}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={handleConfirmBooking}
                                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 group"
                                >
                                    {!user ? 'Login to Continue' : 'Confirm Booking'}
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
