import React from "react";

export default function AnimatedWaves() {
  return (
    <div className="waves-bg">
      <svg className="waves-svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <defs>
          <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00ffe7" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <path className="wave1" d="M0,160 C480,280 960,40 1440,160 L1440,320 L0,320 Z" fill="url(#waveGradient)" />
        <path className="wave2" d="M0,200 C480,320 960,80 1440,200 L1440,320 L0,320 Z" fill="url(#waveGradient)" />
        <path className="wave3" d="M0,240 C480,360 960,120 1440,240 L1440,320 L0,320 Z" fill="url(#waveGradient)" />
      </svg>
    </div>
  );
}
