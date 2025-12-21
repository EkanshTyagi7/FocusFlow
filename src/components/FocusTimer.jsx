import React, { useEffect, useRef, useState } from "react";
import { Timer, RotateCcw } from "lucide-react";
import ButtonForTimer from "./ButtonForTimer";

const FocusTimer = () => {
  const [time, setTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const startAndStopClass = "bg-[#1313EC] rounded-2xl px-5 py-1 cursor-pointer";
  const resetButtonClass =
    "text-gray-700 border-2 rounded-2xl py-1 px-2 cursor-pointer";

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  return (
    <div className=" flex flex-col h-full items-center rounded-2xl pt-8 gap-4">
      <div className="flex gap-1">
        <Timer className="text-gray-700" />
        <p className="text-gray-500">FOCUS SESSION</p>
      </div>
      <div className="border-4 border-gray-500 rounded-full  w-96 h-60 flex items-center justify-center">
        <p className="text-[#1313EC] font-extrabold text-[110px]">
          {formatTime(time)}
        </p>
      </div>
      <p className="font-medium text-[20px]">
        {!isRunning ? "Time to focus" : "Keep going..."}
      </p>
      <div className="flex gap-2 text-2xl font-medium text-white">
        {!isRunning ? (
          <ButtonForTimer
            text={"Start"}
            classname={startAndStopClass}
            value={true}
            onclick={setIsRunning}
          />
        ) : (
          <ButtonForTimer
            text={"Stop"}
            classname={startAndStopClass}
            value={false}
            onclick={setIsRunning}
          />
        )}

        <button
          className={resetButtonClass}
          onClick={() => {
            setIsRunning(false);
            setTime(25 * 60);
            clearInterval(intervalRef.current);
          }}
        >
          <RotateCcw />
        </button>
      </div>
    </div>
  );
};

export default FocusTimer;
