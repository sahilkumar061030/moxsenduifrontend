const MESSAGES = [
  "Analysing your audience…",
  "Crafting subject lines…",
  "Personalising the hook…",
  "Polishing the copy…",
  "Almost ready…",
];

import { useState, useEffect } from "react";

export default function Loader() {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setMsgIdx((i) => (i + 1) % MESSAGES.length);
    }, 900);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 py-10">
      {/* Animated dots */}
      <div className="flex items-center gap-2">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-3 h-3 rounded-full bg-[#b8ff1a] animate-bounce-dot"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
      </div>

      {/* Pulsing ring */}
      <div className="relative flex items-center justify-center">
        <div
          className="absolute w-16 h-16 rounded-full border-2 border-[rgba(184,255,26,0.2)]"
          style={{ animation: "glow 1.5s ease-in-out infinite alternate" }}
        />
        <div
          className="w-10 h-10 rounded-full border-2 border-t-[#b8ff1a] border-r-transparent border-b-transparent border-l-transparent"
          style={{ animation: "spin 0.8s linear infinite" }}
        />
        <span className="absolute text-lg">✉</span>
      </div>

      <p
        key={msgIdx}
        className="text-[#6b6b9a] text-sm font-medium animate-fade-in"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {MESSAGES[msgIdx]}
      </p>
    </div>
  );
}
