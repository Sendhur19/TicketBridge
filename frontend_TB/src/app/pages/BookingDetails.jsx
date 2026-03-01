import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Mail, Phone, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export default function BookingDetails() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        email: user?.email || '',
        mobile: ''
    });
    const [errors, setErrors] = useState({});
    const [pendingBooking, setPendingBooking] = useState(null);

    const city = localStorage.getItem('selectedCity') || 'Mumbai';

    useEffect(() => {
        const stored = localStorage.getItem('pendingBooking');
        if (!stored) {
            navigate('/');
            return;
        }
        setPendingBooking(JSON.parse(stored));
        if (user?.email) {
            setFormData(prev => ({ ...prev, email: user.email }));
        }
    }, [navigate, user]);

    const validate = () => {
        const newErrors = {};
        if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        if (!formData.mobile || !/^\d{10}$/.test(formData.mobile)) {
            newErrors.mobile = 'Please enter a valid 10-digit mobile number';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            const updatedBooking = {
                ...pendingBooking,
                contactEmail: formData.email,
                contactMobile: formData.mobile
            };
            localStorage.setItem('pendingBooking', JSON.stringify(updatedBooking));
            navigate('/booking-summary');
        }
    };

    if (!pendingBooking) return null;

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <Navbar city={city} />

            <main className="max-w-xl mx-auto px-4 py-12">
                <div className="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 overflow-hidden border border-gray-100">
                    <div className="bg-indigo-600 px-8 py-10 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                        <h1 className="text-3xl font-bold mb-2">Contact Details</h1>
                        <p className="text-indigo-100 text-sm">Almost there! We'll send your ticket to these details.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                    <Mail className="size-4 text-indigo-500" />
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-indigo-500'} focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none`}
                                    placeholder="Enter your email"
                                />
                                {errors.email && <p className="mt-2 text-xs text-red-500 font-medium">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                    <Phone className="size-4 text-indigo-500" />
                                    Mobile Number
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium border-r pr-3">+91</span>
                                    <input
                                        type="text"
                                        value={formData.mobile}
                                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                                        className={`w-full pl-16 pr-4 py-3 rounded-xl border ${errors.mobile ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-indigo-500'} focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none`}
                                        placeholder="10-digit number"
                                    />
                                </div>
                                {errors.mobile && <p className="mt-2 text-xs text-red-500 font-medium">{errors.mobile}</p>}
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 group"
                        >
                            Continue to Summary
                            <ChevronRight className="size-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </div>

                <div className="mt-8 px-4">
                    <div className="flex items-center gap-4 text-gray-400 text-xs justify-center uppercase tracking-widest font-semibold">
                        <span className="text-indigo-600">Details</span>
                        <div className="h-px w-8 bg-gray-200" />
                        <span>Summary</span>
                        <div className="h-px w-8 bg-gray-200" />
                        <span>Payment</span>
                    </div>
                </div>
            </main>
        </div>
    );
}
