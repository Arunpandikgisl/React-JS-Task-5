import React, { useState, useEffect } from "react";
import "./StopWatch.css";

const StopWatch = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval); // cleanup (important)
    };
  }, [isRunning]);

  const formatTime = () => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="stopWatch">
      <h1>⏱ StopWatch</h1>
      <div className="time">{formatTime()}</div>

      <div className="buttons">
        <button onClick={() => setIsRunning(true)}>Start▶️ </button>
        <button onClick={() => setIsRunning(false)}>Stop ⏹ </button>
        <button onClick={() => {
          setIsRunning(false);
          setSeconds(0);
        }}>
          Reset🔄 
        </button>
      </div>
    </div>
  );
};

export default StopWatch;