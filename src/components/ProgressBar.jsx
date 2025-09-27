import React from 'react';

const ProgressBar = ({ progress }) => {
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    // The background track
    <div className="w-full bg-slate-700 rounded-full h-2.5 overflow-hidden">
      
      {/* --- KEY CHANGE: A new, elegant gradient from Cyan to a deeper Blue --- */}
      <div
        className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2.5 rounded-full transition-all duration-700 ease-out"
        style={{ width: `${clampedProgress}%` }}
      ></div>

    </div>
  );
};

export default ProgressBar;