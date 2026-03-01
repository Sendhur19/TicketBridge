import { MapPin } from 'lucide-react';

export default function CityCard({ city, onClick }) {
    return (
        <button
            onClick={onClick}
            className="group relative bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:border-indigo-300"
        >
            <div className="flex flex-col items-center gap-3">
                <div className="flex items-center justify-center size-14 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 group-hover:from-indigo-200 group-hover:to-purple-200 transition-all duration-200">
                    <MapPin className="size-7 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors duration-200">
                    {city}
                </h3>
            </div>
        </button>
    );
}
