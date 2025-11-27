import React from "react";
import { useTimer } from "../../hooks/useTimer";

const Timer = ({ duration, onTimeUp, isRunning }) => {
  const { timeLeft, startTimer, stopTimer } = useTimer(duration, onTimeUp);

  React.useEffect(() => {
    if (isRunning) {
      startTimer();
    } else {
      stopTimer();
    }
  }, [isRunning, startTimer, stopTimer]);

  const progress = (timeLeft / duration) * 100;

  return (
    <div className="timer-container">
      <div className="timer-bar">
        <div className="timer-progress" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="timer-text">{timeLeft}s</div>
    </div>
  );
};

export default Timer;
