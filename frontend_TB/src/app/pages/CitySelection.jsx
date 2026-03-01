import { useNavigate } from 'react-router';
import { MapPin } from 'lucide-react';
import CityCard from '../components/CityCard';

const cities = [
    'Mumbai',
    'Delhi',
    'Bangalore',
    'Hyderabad',
    'Chennai',
    'Kolkata',
    'Pune',
    'Ahmedabad',
];

export default function CitySelection() {
    const navigate = useNavigate();

    const handleCitySelect = (city) => {
        localStorage.setItem('selectedCity', city);
        navigate(`/movies/${city.toLowerCase()}`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-3 rounded-xl">
                            <MapPin className="size-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                TicketBridge
                            </h1>
                            <p className="text-gray-600 text-sm">
                                Your gateway to amazing entertainment
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* City Selection */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-10">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        Select Your City
                    </h2>
                    <p className="text-gray-600">
                        Choose your city to discover movies playing near you
                    </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {cities.map((city) => (
                        <CityCard
                            key={city}
                            city={city}
                            onClick={() => handleCitySelect(city)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
