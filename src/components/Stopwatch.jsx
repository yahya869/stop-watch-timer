import { useState, useRef } from "react";
import LapList from "./LapList";
import TimerCircle from "./TimerCircle";
import { CirclePlay, CircleStop, ListEnd, RotateCcw, Share2 } from "lucide-react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  const startStop = () => {
    if (isRunning) {
      clearInterval(intervalRef.current);
    } else {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }
    setIsRunning(!isRunning);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setTime(0);
    setLaps([]);
    setIsRunning(false);
  };

  const addLap = () => {
    if (time > 0) {
      setLaps([{ id: laps.length + 1, lapTime: time }, ...laps]);
    }
  };

  const formatTime = (t) => {
    const ms = Math.floor((t % 1000) / 10);
    const s = Math.floor((t / 1000) % 60);
    const m = Math.floor((t / (1000 * 60)) % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString()
      .padStart(2, "0")}.${ms.toString().padStart(2, "0")}`;
  };


  const shareLaps = async () => {
    if (laps.length === 0) {
      alert("No laps to share!");
      return;
    }

    // Laps ko text me convert karo
    const lapText = laps
      .map((lap) => `Lap #${lap.id} ${formatTime(lap.lapTime)}`)
      .join("\n");

    // Share API agar supported hai
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Stopwatch Laps",
          text: lapText,
        });
      } catch (err) {
        console.error("Sharing cancelled", err);
      }
    } else {
      // Agar share API available nahi to clipboard copy
      await navigator.clipboard.writeText(lapText);
      alert("✅ Laps copied to clipboard!");
    }
  };


  return (
    <div className="bg-cyan-950  text-gray-300 p-6 rounded-2xl shadow-2xl w-[320px] text-center">
      <TimerCircle time={time} />
      {/* <h1 className="text-4xl font-bold my-4">{formatTime(time)}</h1> */}
      <LapList laps={laps} formatTime={formatTime} />
      <div className="flex justify-center gap-4 my-4">
        <button onClick={reset} className="p-4 rounded-full text-cyan-950 bg-yellow-400">
          {<RotateCcw />}
        </button>
        <button
          onClick={startStop}
          className={`p-4 rounded-full  ${
            isRunning ? "bg-yellow-400 " : "bg-yellow-400"
          } text-cyan-950 text-xl`}
        >
          {isRunning ? <CircleStop /> : <CirclePlay />}
        </button>
        <button onClick={addLap} className="p-4 rounded-full text-cyan-950 bg-yellow-400">
          <ListEnd />
        </button>
        <button onClick={shareLaps} className="p-4 rounded-full text-cyan-950 bg-yellow-400">
          <Share2 />
        </button>

      </div>

    </div>
  );
}
