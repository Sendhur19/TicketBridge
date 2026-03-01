import { Link, useLocation, useNavigate } from 'react-router';
import { Film, MapPin, Ticket, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ city }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const isActive = (path) => {
        return location.pathname.startsWith(path);
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-lg transition-transform duration-200 group-hover:scale-105">
                            <Ticket className="size-5 text-white" />
                        </div>
                        <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            TicketBridge
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="flex items-center gap-6">
                        {city && (
                            <>
                                <Link
                                    to={`/movies/${city}`}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${isActive('/movies')
                                        ? 'text-indigo-600'
                                        : 'text-gray-600 hover:text-indigo-600'
                                        }`}
                                >
                                    <Film className="size-4" />
                                    Movies
                                    {isActive('/movies') && (
                                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />
                                    )}
                                </Link>

                                {user && (
                                    <Link
                                        to="/bookings"
                                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${isActive('/bookings')
                                            ? 'text-indigo-600'
                                            : 'text-gray-600 hover:text-indigo-600'
                                            }`}
                                    >
                                        <Ticket className="size-4" />
                                        My Bookings
                                        {isActive('/bookings') && (
                                            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />
                                        )}
                                    </Link>
                                )}

                                {/* City Badge */}
                                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium">
                                    <MapPin className="size-3.5" />
                                    {city}
                                </div>
                            </>
                        )}

                        {/* Auth Button */}
                        {user ? (
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-red-600 transition-colors duration-200"
                            >
                                <LogOut className="size-4" />
                                Logout
                            </button>
                        ) : (
                            <Link
                                to="/login"
                                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors duration-200"
                            >
                                <LogIn className="size-4" />
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
