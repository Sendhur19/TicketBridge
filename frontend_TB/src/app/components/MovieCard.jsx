import { useState } from 'react';
import { Star, Clock } from 'lucide-react';
import { Link } from 'react-router';

export default function MovieCard({
    id,
    title,
    language,
    rating,
    duration,
    genre,
    imageUrl,
}) {
    const [imageLoaded, setImageLoaded] = useState(false);

    return (
        <div className="group relative bg-white rounded-xl overflow-hidden shadow-md transition-all duration-200 hover:shadow-xl hover:-translate-y-1">
            {/* Movie Poster */}
            <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">
                {!imageLoaded && (
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
                )}
                <img
                    src={imageUrl}
                    alt={title}
                    className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                    onLoad={() => setImageLoaded(true)}
                />

                {/* Hover Overlay with Book Now Button */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                        <Link
                            to={`/movie/${id}`}
                            className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-4 rounded-lg font-medium text-center transition-colors duration-200"
                        >
                            Book Now
                        </Link>
                    </div>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-md">
                    <Star className="size-3.5 text-yellow-400 fill-yellow-400" />
                    <span className="text-white text-xs font-semibold">{rating}</span>
                </div>
            </div>

            {/* Movie Info */}
            <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors duration-200">
                    {title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 mb-1">
                    <span className="px-2 py-1 bg-gray-100 rounded-md font-medium">
                        {language}
                    </span>
                    <span className="px-2 py-1 bg-gray-100 rounded-md">{genre}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-2">
                    <Clock className="size-3.5" />
                    {duration}
                </div>
            </div>
        </div>
    );
}
