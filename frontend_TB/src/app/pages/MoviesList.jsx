import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { getMovies } from '../../services/movies';

export default function MoviesList() {
    const { city } = useParams();
    const [loading, setLoading] = useState(true);
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);
            setError('');
            try {
                const data = await getMovies(city);
                setMovies(data);
            } catch (err) {
                setError('Failed to load movies. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, [city]);

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar city={city} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">
                        Now Showing in {city}
                    </h1>
                    <p className="text-gray-600">
                        Book your favorite movies at the best prices
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                        {[...Array(6)].map((_, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-xl overflow-hidden shadow-md"
                            >
                                <div className="aspect-[2/3] bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
                                <div className="p-4 space-y-3">
                                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                                    <div className="h-3 bg-gray-200 rounded w-2/3 animate-pulse" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-8 rounded-xl text-center">
                        <p className="font-medium">{error}</p>
                        <p className="text-sm mt-1 text-red-600">
                            Make sure the backend server is running at{' '}
                            <code className="bg-red-100 px-1 rounded">http://localhost:8000</code>
                        </p>
                    </div>
                ) : movies.length === 0 ? (
                    <div className="bg-white rounded-xl p-12 text-center shadow-md">
                        <p className="text-gray-600 text-lg">
                            No movies currently showing in{' '}
                            <span className="font-semibold capitalize">{city}</span>.
                        </p>
                        <p className="text-gray-500 text-sm mt-2">
                            Try selecting a different city.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                        {movies.map((movie) => (
                            <MovieCard key={movie.id} {...movie} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
