export default function LapList({ laps, formatTime }) {
  return (
    <div className="mt-4">
      {laps.map((lap) => (
        <div
          key={lap.id}
          className="flex justify-between px-4 py-1 border-b border-gray-600 text-sm"
        >
          <span>{lap.id}.</span>
          <span>{formatTime(lap.lapTime)}</span>
        </div>
      ))}
    </div>
  );
}
