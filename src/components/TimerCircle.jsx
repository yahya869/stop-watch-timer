export default function TimerCircle({ time }) {
  const seconds = (time / 1000) % 60;
  const strokeDashoffset = 440 - (440 * seconds) / 60;

  // Format full time for center display
  const ms = Math.floor((time % 1000) / 10);
  const s = Math.floor((time / 1000) % 60);
  const m = Math.floor((time / (1000 * 60)) % 60);
  const formatted = `${m.toString().padStart(2, "0")}:${s
    .toString()
    .padStart(2, "0")}.${ms.toString().padStart(2, "0")}`;

  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-full h-full rotate-[-90deg]">
        {/* Background Circle */}
        <circle
          cx="96"
          cy="96"
          r="90"
          stroke="gray"
          strokeWidth="10"
          fill="none"
        />
        {/* Progress Circle */}
        <circle
          cx="96"
          cy="96"
          r="90"
          stroke="#fbbf24"
          strokeWidth="6"
          fill="none"
          strokeDasharray="440"
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-100 ease-linear"
        />
      </svg>

      {/* Time Display Inside Circle */}
      <div className="absolute inset-0 flex flex-col justify-center items-center">
        <span className="text-3xl font-mono font-bold ">{formatted}</span>
      </div>
    </div>
  );
}
