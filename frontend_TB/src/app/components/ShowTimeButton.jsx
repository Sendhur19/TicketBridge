export default function ShowTimeButton({
    time,
    available,
    selected,
    onClick,
}) {
    return (
        <button
            onClick={onClick}
            className={`px-4 py-3 rounded-lg border-2 font-medium transition-all duration-200 ${selected
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-indigo-300 hover:bg-indigo-50/50'
                }`}
        >
            <div className="text-sm font-semibold">{time}</div>
            <div className="text-xs text-gray-500 mt-0.5">
                {available} seats
            </div>
        </button>
    );
}
