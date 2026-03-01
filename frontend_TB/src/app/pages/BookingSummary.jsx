import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle, CreditCard, Calendar, Clock, MapPin, Ticket, Receipt, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import { confirmBooking, simulatePayment } from '../../services/bookingConfirm';

export default function BookingSummary() {
    const navigate = useNavigate();
    const [bookingData, setBookingData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [paying, setPaying] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [bookingIds, setBookingIds] = useState([]);

    const city = localStorage.getItem('selectedCity') || 'Mumbai';

    useEffect(() => {
        const stored = localStorage.getItem('pendingBooking');
        if (!stored) {
            navigate('/');
            return;
        }
        setBookingData(JSON.parse(stored));
    }, [navigate]);

    const handleConfirmBooking = async () => {
        setLoading(true);
        try {
            // 1. Confirm Booking (Create records in DB)
            const response = await confirmBooking(
                parseInt(bookingData.movieId),
                bookingData.seats,
                {
                    email: bookingData.contactEmail,
                    mobile_number: bookingData.contactMobile,
                    seat_category: bookingData.seatDetails[0].category,
                    price_per_ticket: bookingData.seatDetails[0].price,
                    total_amount: bookingData.totalAmount
                }
            );

            const newBookingIds = response.map(b => b.id);
            setBookingIds(newBookingIds);

            // 2. Navigate to Payment Processing State (Visually)
            setLoading(false);
            setPaying(true);

            // 3. Simulate Payment
            await simulatePayment(newBookingIds);

            // 4. Successful Payment Handling (with 3s delay for realism)
            setTimeout(() => {
                setPaying(false);
                setShowSuccess(true);
                localStorage.removeItem('pendingBooking');
                // The backend already handles email confirmation via Celery in create_booking task
            }, 3000);

        } catch (error) {
            console.error("Booking workflow failed", error);
            setLoading(false);
            setPaying(false);
            alert("Booking failed. Please try again.");
        }
    };

    const handlePayment = () => {
        // This button is likely not needed if the first button initiates the whole flow,
        // but it can be used if step 1 succeeded but step 3 failed.
        handleConfirmBooking();
    };

    if (!bookingData) return null;

    const { movieTitle, seats, showTime, totalAmount, seatDetails } = bookingData;
    const date = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const [day, actualDate] = date.split(', ');

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 pb-20">
            <Navbar city={city} />

            <main className="max-w-4xl mx-auto px-4 py-8">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-6 transition-colors font-medium"
                >
                    <ChevronLeft className="size-4" />
                    Back to Details
                </button>

                <div className="grid md:grid-cols-5 gap-8 items-start">
                    {/* Left: Summary Card */}
                    <div className="md:col-span-3 space-y-6">
                        <div className="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 overflow-hidden border border-gray-100">
                            <div className="p-8 border-b border-gray-50">
                                <h1 className="text-2xl font-bold mb-1">Booking Summary</h1>
                                <p className="text-gray-400 text-sm">Review your ticket information</p>
                            </div>

                            <div className="p-8 space-y-8">
                                <div className="flex gap-6">
                                    <div className="size-16 bg-indigo-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                                        <Ticket className="size-8 text-indigo-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900">{movieTitle}</h2>
                                        <div className="flex items-center gap-2 text-gray-500 mt-1 text-sm">
                                            <MapPin className="size-3" />
                                            <span>Wave Cinemas, {city}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-y-6 gap-x-12">
                                    <div className="space-y-1">
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Date & Day</p>
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            <Calendar className="size-4 text-indigo-500" />
                                            <span>{actualDate} • {day}</span>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Show Time</p>
                                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                                            <Clock className="size-4 text-indigo-500" />
                                            <span>{showTime}</span>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Seats</p>
                                        <p className="text-gray-700 font-bold">{seats.join(', ')}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Category</p>
                                        <p className="text-gray-700 font-bold">{seatDetails[0].category}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-8 border-t border-gray-100">
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Tickets ({seats.length} x ₹{seatDetails[0].price})</span>
                                        <span className="font-semibold">₹{totalAmount}</span>
                                    </div>
                                    <div className="flex justify-between text-base pt-3 border-t border-gray-200">
                                        <span className="font-bold">Total Amount</span>
                                        <span className="text-2xl font-black text-indigo-600">₹{totalAmount}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Payment Action */}
                    <div className="md:col-span-2 space-y-6 sticky top-24">
                        <div className="bg-white rounded-3xl p-8 shadow-xl shadow-indigo-100/50 border border-indigo-50">
                            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                                <Receipt className="size-5 text-indigo-600" />
                                Confirm Payment
                            </h3>

                            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-dashed border-gray-200">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Payable Amount</p>
                                <p className="text-3xl font-black text-slate-900">₹{totalAmount}</p>
                            </div>

                            {bookingIds.length === 0 ? (
                                <button
                                    onClick={handleConfirmBooking}
                                    disabled={loading}
                                    className="w-full bg-slate-900 hover:bg-black text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <span className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        "Confirm Details"
                                    )}
                                </button>
                            ) : (
                                <button
                                    onClick={handlePayment}
                                    disabled={paying}
                                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-3 group"
                                >
                                    {paying ? (
                                        <>
                                            <span className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            <span>Processing...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Confirm Payment</span>
                                            <ChevronRight className="size-5 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            )}
                        </div>

                        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
                            <p className="text-xs text-amber-700 leading-relaxed font-medium">
                                * This is a simulated payment gateway for demonstration purposes. Confirmation will trigger a success popup and notification.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Success Modal */}
            {showSuccess && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop with fade-in */}
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in" />

                    {/* Modal with scale-in */}
                    <div className="bg-white rounded-[40px] p-10 max-w-md w-full text-center shadow-2xl relative overflow-hidden transition-all duration-300 animate-in zoom-in-95 slide-in-from-bottom-4">
                        {/* Decorative circles */}
                        <div className="absolute -top-20 -right-20 size-60 bg-green-50 rounded-full blur-3xl opacity-50" />
                        <div className="absolute -bottom-20 -left-20 size-60 bg-indigo-50 rounded-full blur-3xl opacity-50" />

                        <div className="relative">
                            <div className="size-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                                <CheckCircle className="size-12 text-green-600" />
                            </div>

                            <h2 className="text-3xl font-black text-gray-900 mb-2">Booking Confirmed Successfully</h2>
                            <p className="text-gray-500 mb-8 font-medium">Your tickets have been sent to your email.</p>

                            <div className="bg-gray-50 rounded-3xl p-6 mb-8 text-left space-y-4 border border-gray-100">
                                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                                    <span className="text-gray-400 text-sm font-bold uppercase">Movie</span>
                                    <span className="font-bold text-gray-900 text-right">{movieTitle}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400 text-sm font-bold uppercase">Seats</span>
                                    <span className="font-black text-indigo-600 text-right">{seats.join(', ')}</span>
                                </div>
                                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                                    <span className="text-gray-400 text-sm font-bold uppercase">Total</span>
                                    <span className="font-black text-gray-900 text-right">₹{totalAmount}</span>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate('/bookings')}
                                className="w-full bg-indigo-600 hover:bg-slate-900 text-white py-4 rounded-2xl font-bold transition-all shadow-xl shadow-indigo-100"
                            >
                                View My Bookings
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
