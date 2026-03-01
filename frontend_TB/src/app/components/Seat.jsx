export default function Seat({
    seatNumber,
    isBooked,
    isSelected,
    onToggle,
}) {
    return (
        <button
            onClick={onToggle}
            disabled={isBooked}
            className={`size-10 rounded-md text-[10px] font-medium transition-all duration-200 ${isBooked
                ? 'bg-gray-400 text-white cursor-not-allowed opacity-50'
                : isSelected
                    ? 'bg-green-500 text-white scale-105 shadow-md border-green-600'
                    : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-indigo-400 hover:scale-105'
                }`}
        >
            {seatNumber}
        </button>
    );
}
