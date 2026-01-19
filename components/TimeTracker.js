import React from "react";

export default function TimeTracker({ spentTime, setSpentTime }) {
  const handleTimeChange = (e) => {
    const newTime = e.target.value;
    setSpentTime(newTime); // Update the spent time
  };

  return (
    <div>
      <input
        type="number"
        value={spentTime}
        onChange={handleTimeChange}
        placeholder="Time spent (hours)"
      />
    </div>
  );
}
