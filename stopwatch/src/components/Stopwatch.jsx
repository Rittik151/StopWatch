import React, { useState, useEffect } from "react";

const Stopwatch = ({ label = "Stopwatch" }) => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => setTime((prev) => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  return (
    <div style={{alignItems:'center',textAlign:'center'}}>
      <h2 className="mb-4">{label}</h2>
      <h1 className="display-3">
        {String(Math.floor(time / 60)).padStart(2, "0")}:
        {String(time % 60).padStart(2, "0")}
      </h1>

      <div className="mt-4">
        <button
          style={{margin:'5px',backgroundColor:'green'}}
          onClick={() => setRunning(true)}
        >
          Start
        </button>
        <button
          style={{margin:'5px',backgroundColor:'royalblue'}}
          onClick={() => setRunning(false)}
        >
          Stop
        </button>
        <button
          style={{margin:'5px',backgroundColor:'red'}}
          onClick={() => {
            setRunning(false);
            setTime(0);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;
